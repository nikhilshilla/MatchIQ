import { GAME_CONSTANTS } from '../utils/constants';
import { Player, PlayerRole, FantasyTeam, ValidationError } from '../types';

export interface TeamValidationResult {
    isValid: boolean;
    errors: ValidationError[];
    metadata: {
        totalCredits: number;
        usedCredits: number;
        remainingCredits: number;
        teamComposition: Record<string, number>;
        roleDistribution: Record<PlayerRole, number>;
        canAddCaptain: boolean;
        isComplete: boolean;
    };
}

export class FantasyEngine {

    /**
     * Validates if a player can be added to the team
     */
    static validateAddPlayer(
        currentPlayers: Player[],
        newPlayer: Player,
        allPlayers: Player[]
    ): TeamValidationResult {
        const errors: ValidationError[] = [];

        // 1. Check if already selected
        if (currentPlayers.find(p => p.id === newPlayer.id)) {
            errors.push(new ValidationError('Player already in team', 'DUPLICATE_PLAYER'));
        }

        // 2. Check team size
        if (currentPlayers.length >= GAME_CONSTANTS.TOTAL_PLAYERS) {
            errors.push(new ValidationError(
                `Team is full (${GAME_CONSTANTS.TOTAL_PLAYERS} players max)`,
                'TEAM_FULL'
            ));
        }

        // 3. Check credit limit
        const currentCredits = currentPlayers.reduce((sum, p) => sum + p.credits, 0);
        if (currentCredits + newPlayer.credits > GAME_CONSTANTS.TOTAL_CREDITS) {
            errors.push(new ValidationError(
                `Credit limit exceeded. Available: ${GAME_CONSTANTS.TOTAL_CREDITS - currentCredits}, Required: ${newPlayer.credits}`,
                'CREDIT_EXCEEDED'
            ));
        }

        // 4. Check team quota (max 7 from one team)
        const teamCount = currentPlayers.filter(p => p.teamId === newPlayer.teamId).length;
        if (teamCount >= GAME_CONSTANTS.MAX_PER_TEAM) {
            errors.push(new ValidationError(
                `Maximum ${GAME_CONSTANTS.MAX_PER_TEAM} players allowed from one team`,
                'TEAM_QUOTA_EXCEEDED'
            ));
        }

        // 5. Check role constraints
        const roleCount = currentPlayers.filter(p => p.role === newPlayer.role).length;
        const roleLimit = GAME_CONSTANTS.CONSTRAINTS[newPlayer.role].max;
        if (roleCount >= roleLimit) {
            errors.push(new ValidationError(
                `Maximum ${roleLimit} ${newPlayer.role} players allowed`,
                'ROLE_QUOTA_EXCEEDED'
            ));
        }

        // 6. Check if player is injured
        if (newPlayer.isInjured) {
            errors.push(new ValidationError(
                'Player is injured and unavailable',
                'PLAYER_INJURED'
            ));
        }

        const newTeam = [...currentPlayers, newPlayer];
        return this.generateResult(newTeam, errors);
    }

    /**
     * Validates captain/vice-captain selection
     */
    static validateCaptains(
        players: Player[],
        captainId: string,
        viceCaptainId: string
    ): { valid: boolean; error?: ValidationError } {
        if (!captainId || !players.find(p => p.id === captainId)) {
            return {
                valid: false,
                error: new ValidationError('Captain must be selected from the team', 'INVALID_CAPTAIN')
            };
        }

        if (!viceCaptainId || !players.find(p => p.id === viceCaptainId)) {
            return {
                valid: false,
                error: new ValidationError('Vice-Captain must be selected from the team', 'INVALID_VICE_CAPTAIN')
            };
        }

        if (captainId === viceCaptainId) {
            return {
                valid: false,
                error: new ValidationError('Captain and Vice-Captain must be different', 'SAME_CAPTAIN_VC')
            };
        }

        return { valid: true };
    }

    /**
     * Final validation before saving team
     */
    static validateFinalTeam(players: Player[]): TeamValidationResult {
        const errors: ValidationError[] = [];

        if (players.length !== GAME_CONSTANTS.TOTAL_PLAYERS) {
            errors.push(new ValidationError(
                `Select exactly ${GAME_CONSTANTS.TOTAL_PLAYERS} players (currently ${players.length})`,
                'INCOMPLETE_TEAM'
            ));
        }

        // Validate role minimums
        const roleDist = this.getRoleDistribution(players);
        Object.entries(GAME_CONSTANTS.CONSTRAINTS).forEach(([role, limits]) => {
            if (roleDist[role as PlayerRole] < limits.min) {
                errors.push(new ValidationError(
                    `Minimum ${limits.min} ${role} required`,
                    'MIN_ROLE_NOT_MET'
                ));
            }
        });

        return this.generateResult(players, errors);
    }

    /**
     * Calculate fantasy points for a player based on match stats
     */
    static calculatePoints(
        player: Player,
        stats: any,
        isCaptain: boolean,
        isViceCaptain: boolean
    ): number {
        let points = 0;

        // Batting points
        points += stats.runs * GAME_CONSTANTS.POINTS.RUN;
        points += stats.fours * GAME_CONSTANTS.POINTS.BOUNDARY_BONUS;
        points += stats.sixes * GAME_CONSTANTS.POINTS.SIX_BONUS;

        if (stats.runs >= 50) points += GAME_CONSTANTS.POINTS.HALF_CENTURY_BONUS;
        if (stats.runs >= 100) points += GAME_CONSTANTS.POINTS.CENTURY_BONUS;

        // Bowling points
        points += stats.wickets * GAME_CONSTANTS.POINTS.WICKET;
        if (stats.wickets >= 3) points += GAME_CONSTANTS.POINTS.THREE_WICKET_HAUL;
        if (stats.wickets >= 5) points += GAME_CONSTANTS.POINTS.FIVE_WICKET_HAUL;
        if (stats.maidens > 0) points += stats.maidens * GAME_CONSTANTS.POINTS.MAIDEN_OVER;

        // Fielding points
        points += (stats.catches || 0) * GAME_CONSTANTS.POINTS.CATCH;
        points += (stats.stumpings || 0) * GAME_CONSTANTS.POINTS.STUMPING;
        points += (stats.runOuts || 0) * GAME_CONSTANTS.POINTS.RUN_OUT;

        // Economy rate (min 2 overs bowled)
        if (player.role !== PlayerRole.BAT && stats.overs >= 2) {
            const economy = stats.runsConceded / stats.overs;
            if (economy < 5) points += GAME_CONSTANTS.POINTS.ECONOMY_BELOW_5;
            else if (economy < 6) points += GAME_CONSTANTS.POINTS.ECONOMY_5_TO_6;
            else if (economy > 10) points += GAME_CONSTANTS.POINTS.ECONOMY_ABOVE_10;
            else if (economy > 9) points += GAME_CONSTANTS.POINTS.ECONOMY_9_TO_10;
        }

        // Strike rate (min 10 balls faced)
        if (player.role !== PlayerRole.BOWL && stats.balls >= 10) {
            const sr = (stats.runs / stats.balls) * 100;
            if (sr > 170) points += GAME_CONSTANTS.POINTS.SR_ABOVE_170;
            else if (sr > 150) points += GAME_CONSTANTS.POINTS.SR_150_TO_170;
            else if (sr > 130) points += GAME_CONSTANTS.POINTS.SR_130_TO_150;
            else if (sr < 60) points -= GAME_CONSTANTS.POINTS.SR_Below_60;
            else if (sr < 70) points -= GAME_CONSTANTS.POINTS.SR_60_TO_70;
        }

        // Apply multipliers
        if (isCaptain) points *= GAME_CONSTANTS.CAPTAIN_MULTIPLIER;
        if (isViceCaptain) points *= GAME_CONSTANTS.VICE_CAPTAIN_MULTIPLIER;

        return Math.round(points * 10) / 10;
    }

    private static getRoleDistribution(players: Player[]): Record<PlayerRole, number> {
        return players.reduce((acc, p) => {
            acc[p.role] = (acc[p.role] || 0) + 1;
            return acc;
        }, {} as Record<PlayerRole, number>);
    }

    private static generateResult(players: Player[], errors: ValidationError[]): TeamValidationResult {
        const usedCredits = players.reduce((sum, p) => sum + p.credits, 0);
        const teamIds = players.map(p => p.teamId);
        const teamComposition = teamIds.reduce((acc, id) => {
            acc[id] = (acc[id] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        return {
            isValid: errors.length === 0,
            errors,
            metadata: {
                totalCredits: GAME_CONSTANTS.TOTAL_CREDITS,
                usedCredits,
                remainingCredits: GAME_CONSTANTS.TOTAL_CREDITS - usedCredits,
                teamComposition,
                roleDistribution: this.getRoleDistribution(players),
                canAddCaptain: players.length >= 11,
                isComplete: players.length === 11 && errors.length === 0
            }
        };
    }
}
