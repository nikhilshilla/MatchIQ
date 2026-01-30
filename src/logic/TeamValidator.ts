import { PlayerRole } from '../types';

interface ValidationResult {
    valid: boolean;
    errors: string[];
    metadata: {
        creditsUsed: number;
        playersPerTeam: Record<string, number>;
        roleDistribution: Record<PlayerRole, number>;
    };
}

const CONSTRAINTS = {
    TOTAL_PLAYERS: 11,
    TOTAL_CREDITS: 100,
    MAX_PER_TEAM: 7,
    MIN_WK: 1,
    MAX_WK: 4,
    MIN_BAT: 3,
    MAX_BAT: 6,
    MIN_BOWL: 3,
    MAX_BOWL: 6,
    MIN_AR: 1,
    MAX_AR: 4,
    CAPTAIN_MULTIPLIER: 2,
    VICE_CAPTAIN_MULTIPLIER: 1.5,
};

export class FantasyTeamEngine {
    static validateTeam(
        selectedPlayers: Array<{ playerId: string; role: PlayerRole; teamId: string; credits: number }>,
        captainId: string,
        viceCaptainId: string
    ): ValidationResult {

        const errors: string[] = [];

        // 1. Count validation
        if (selectedPlayers.length !== CONSTRAINTS.TOTAL_PLAYERS) {
            errors.push(`Select exactly ${CONSTRAINTS.TOTAL_PLAYERS} players`);
        }

        // 2. Credit validation
        const creditsUsed = selectedPlayers.reduce((sum, p) => sum + p.credits, 0);
        if (creditsUsed > CONSTRAINTS.TOTAL_CREDITS) {
            errors.push(`Credit limit exceeded (${creditsUsed}/${CONSTRAINTS.TOTAL_CREDITS})`);
        }

        // 3. Team composition (Max 7 from one team)
        const teamCounts = selectedPlayers.reduce((acc, p) => {
            acc[p.teamId] = (acc[p.teamId] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        Object.entries(teamCounts).forEach(([teamId, count]) => {
            if (count > CONSTRAINTS.MAX_PER_TEAM) {
                errors.push(`Max ${CONSTRAINTS.MAX_PER_TEAM} players from one team (Team ${teamId}: ${count})`);
            }
        });

        // 4. Role constraints
        const roleCounts = selectedPlayers.reduce((acc, p) => {
            acc[p.role] = (acc[p.role] || 0) + 1;
            return acc;
        }, {} as Record<PlayerRole, number>);

        if ((roleCounts[PlayerRole.WK] || 0) < CONSTRAINTS.MIN_WK) errors.push(`Min ${CONSTRAINTS.MIN_WK} Wicket-Keeper required`);
        if ((roleCounts[PlayerRole.WK] || 0) > CONSTRAINTS.MAX_WK) errors.push(`Max ${CONSTRAINTS.MAX_WK} Wicket-Keepers allowed`);
        if ((roleCounts[PlayerRole.BAT] || 0) < CONSTRAINTS.MIN_BAT) errors.push(`Min ${CONSTRAINTS.MIN_BAT} Batsmen required`);
        if ((roleCounts[PlayerRole.BOWL] || 0) < CONSTRAINTS.MIN_BOWL) errors.push(`Min ${CONSTRAINTS.MIN_BOWL} Bowlers required`);

        // 5. Captain validation
        if (!captainId || !selectedPlayers.find(p => p.playerId === captainId)) {
            errors.push('Captain must be selected from team');
        }
        if (!viceCaptainId || !selectedPlayers.find(p => p.playerId === viceCaptainId)) {
            errors.push('Vice-Captain must be selected from team');
        }
        if (captainId === viceCaptainId) {
            errors.push('Captain and Vice-Captain must be different');
        }

        return {
            valid: errors.length === 0,
            errors,
            metadata: {
                creditsUsed,
                playersPerTeam: teamCounts,
                roleDistribution: roleCounts,
            }
        };
    }

    static calculateFantasyPoints(
        playerStats: any,
        playerRole: PlayerRole,
        isCaptain: boolean,
        isViceCaptain: boolean
    ): number {
        let points = 0;

        // Batting points
        points += playerStats.runs; // 1 per run
        points += playerStats.fours * 1; // Boundary bonus
        points += playerStats.sixes * 2; // Six bonus

        // Milestone bonus
        if (playerStats.runs >= 50) points += 8;
        if (playerStats.runs >= 100) points += 16;

        // Bowling points
        points += playerStats.wickets * 25;
        if (playerStats.wickets >= 3) points += 8;
        if (playerStats.wickets >= 5) points += 16;

        // Economy rate (simplified)
        if (playerRole === PlayerRole.BOWL || playerRole === PlayerRole.AR) {
            const overs = playerStats.overs || 1;
            const economy = playerStats.runsConceded / overs;
            if (economy < 5) points += 6;
            else if (economy < 6) points += 4;
            else if (economy > 9) points -= 2;
        }

        // Strike rate (simplified)
        if (playerRole === PlayerRole.BAT || playerRole === PlayerRole.AR || playerRole === PlayerRole.WK) {
            const balls = playerStats.balls || 1;
            const sr = (playerStats.runs / balls) * 100;
            if (sr > 140) points += 6;
            else if (sr > 120) points += 4;
        }

        // Apply multipliers
        if (isCaptain) points *= CONSTRAINTS.CAPTAIN_MULTIPLIER;
        if (isViceCaptain) points *= CONSTRAINTS.VICE_CAPTAIN_MULTIPLIER;

        return Math.round(points * 10) / 10; // 1 decimal precision
    }
}
