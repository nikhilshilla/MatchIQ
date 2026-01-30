import { Tournament, Team, Player, User, Contest, PlayerRole, ContestType } from '../types';
import { INDIAN_STATES, DISTRICTS } from '../utils/constants';

export class SeedDataGenerator {

    static generateTournaments(): Tournament[] {
        const tournaments: Tournament[] = [];
        const now = new Date();

        // Generate 50 tournaments across different states
        let id = 1;
        INDIAN_STATES.forEach((state, stateIdx) => {
            const districts = DISTRICTS[state] || ['Central'];

            districts.forEach((district, distIdx) => {
                // 1-2 tournaments per district
                const count = Math.random() > 0.5 ? 2 : 1;

                for (let i = 0; i < count; i++) {
                    const villages = ['Nagar', 'Pur', 'Gaon', 'Kheda', 'Tanda'];
                    const village = villages[Math.floor(Math.random() * villages.length)];
                    const groundNames = ['Stadium', 'Ground', 'Sports Complex', 'Maidan', 'Arena'];
                    const ground = `${district} ${groundNames[Math.floor(Math.random() * groundNames.length)]}`;

                    const entryFee = [10, 25, 50, 100, 250, 500][Math.floor(Math.random() * 6)];
                    const totalSpots = [50, 100, 200, 500, 1000, 2000][Math.floor(Math.random() * 6)];
                    const filledSpots = Math.floor(Math.random() * totalSpots * 0.8);

                    const startDate = new Date(now);
                    startDate.setDate(startDate.getDate() + Math.floor(Math.random() * 7) + 1);

                    const trending = Math.min(100, Math.floor((filledSpots / totalSpots) * 100) + Math.floor(Math.random() * 20));

                    tournaments.push({
                        id: `tour-${id}`,
                        name: `${district} Premier League ${2024 + (id % 2)}`,
                        sportType: 'CRICKET',
                        location: {
                            state,
                            district,
                            village: `${district} ${village}`,
                            groundName: ground,
                            coordinates: {
                                latitude: 20 + Math.random() * 15,
                                longitude: 72 + Math.random() * 15
                            }
                        },
                        schedule: {
                            startDate,
                            endDate: new Date(startDate.getTime() + 3 * 24 * 60 * 60 * 1000),
                            overs: [5, 10, 20][Math.floor(Math.random() * 3)],
                            matchDuration: 180
                        },
                        economics: {
                            entryFee,
                            prizePool: entryFee * totalSpots * 0.85,
                            platformFeePercent: 15,
                            firstPrize: entryFee * totalSpots * 0.30
                        },
                        capacity: {
                            totalSpots,
                            filledSpots,
                            waitlist: Math.floor(Math.random() * 50)
                        },
                        status: 'UPCOMING',
                        tags: trending > 80 ? ['Trending', 'Hot'] : trending > 50 ? ['Popular'] : ['New'],
                        trendingScore: trending,
                        image: `https://picsum.photos/400/200?random=${id}`
                    });

                    id++;
                }
            });
        });

        return tournaments.sort((a, b) => b.trendingScore - a.trendingScore);
    }

    static generateTeams(tournamentIds: string[]): Team[] {
        const teams: Team[] = [];
        const teamNames = [
            ['Royals', 'Kings', 'Warriors', 'Super Kings', 'Knight Riders'],
            ['Tigers', 'Lions', 'Panthers', 'Eagles', 'Hawks'],
            ['Strikers', 'Hitters', 'Smashers', 'Chargers', 'Thunder'],
            ['Giants', 'Titans', 'Challengers', 'Defenders', 'Guardians']
        ];

        tournamentIds.forEach((tourId, idx) => {
            const nameSet = teamNames[idx % teamNames.length];

            for (let i = 0; i < 2; i++) {
                const city = ['Jaipur', 'Delhi', 'Mumbai', 'Chennai', 'Bangalore', 'Kolkata'][Math.floor(Math.random() * 6)];
                const name = `${city} ${nameSet[i]}`;

                teams.push({
                    id: `team-${tourId}-${i}`,
                    tournamentId: tourId,
                    name,
                    shortName: name.substring(0, 3).toUpperCase(),
                    logo: `https://picsum.photos/100/100?random=${tourId}${i}`,
                    color: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'][Math.floor(Math.random() * 5)],
                    players: []
                });
            }
        });

        return teams;
    }

    static generatePlayers(teams: Team[]): Player[] {
        const players: Player[] = [];
        const firstNames = ['Rohit', 'Virat', 'MS', 'Shikhar', 'KL', 'Hardik', 'Jasprit', 'Ravindra', 'Rishabh', 'Shreyas', 'Sanju', 'Yuzvendra', 'Bhuvneshwar', 'Mohammed', 'Shardul', 'Axar', 'Suryakumar', 'Ishan', 'Deepak', 'Rahul'];
        const lastNames = ['Sharma', 'Kohli', 'Dhoni', 'Dhawan', 'Rahul', 'Pandya', 'Bumrah', 'Jadeja', 'Pant', 'Iyer', 'Samson', 'Chahal', 'Kumar', 'Shami', 'Thakur', 'Patel', 'Yadav', 'Kishan', 'Chahar', 'Dravid'];

        teams.forEach(team => {
            // Generate 11-15 players per team
            const playerCount = 11 + Math.floor(Math.random() * 5);

            for (let i = 0; i < playerCount; i++) {
                const role = this.getRandomRole(i);
                const skill = 0.4 + Math.random() * 0.6;
                const credits = this.calculateCredits(skill, role);

                const player: Player = {
                    id: `player-${team.id}-${i}`,
                    tournamentId: team.tournamentId,
                    teamId: team.id,
                    name: `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
                    role,
                    credits,
                    skillIndex: skill,
                    form: ['Excellent', 'Good', 'Average', 'Poor'][Math.floor(Math.random() * 4)] as any,
                    stats: {
                        matches: 10 + Math.floor(Math.random() * 90),
                        runs: Math.floor(Math.random() * 4000),
                        wickets: Math.floor(Math.random() * 200),
                        average: 15 + Math.random() * 40,
                        strikeRate: 80 + Math.random() * 100,
                        economy: role !== PlayerRole.BAT ? 4 + Math.random() * 8 : undefined
                    },
                    image: `https://picsum.photos/100/100?random=${team.id}${i}`,
                    isInjured: Math.random() > 0.95
                };

                players.push(player);
                team.players.push(player.id);
            }
        });

        return players;
    }

    private static getRandomRole(index: number): PlayerRole {
        if (index === 0) return PlayerRole.WK; // First player usually WK
        if (index < 6) return PlayerRole.BAT;
        if (index < 9) return PlayerRole.AR;
        return PlayerRole.BOWL;
    }

    private static calculateCredits(skill: number, role: PlayerRole): number {
        const base = 7 + (skill * 4); // 7.0 to 11.0
        const adjustment = role === PlayerRole.AR ? 0.5 : 0; // All-rounders cost more
        return Math.min(11, Math.max(7, Math.round((base + adjustment) * 10) / 10));
    }

    static generateContests(tournaments: Tournament[]): Contest[] {
        const contests: Contest[] = [];

        tournaments.slice(0, 10).forEach((tour, idx) => {
            // Mega Contest
            contests.push({
                id: `contest-${tour.id}-mega`,
                tournamentId: tour.id,
                name: '₹25,000 Mega Contest',
                type: ContestType.MEGA,
                entryFee: tour.economics.entryFee,
                prizePool: 25000,
                maxEntries: 1000,
                currentEntries: 856,
                prizeBreakup: this.generatePrizeBreakup(25000, 1000, 'MEGA'),
                isGuaranteed: true,
                joinedUserIds: [],
                status: 'OPEN'
            });

            // Head to Head
            contests.push({
                id: `contest-${tour.id}-h2h`,
                tournamentId: tour.id,
                name: 'Head to Head',
                type: ContestType.HEAD_TO_HEAD,
                entryFee: tour.economics.entryFee,
                prizePool: tour.economics.entryFee * 2 * 0.9,
                maxEntries: 2,
                currentEntries: 1,
                prizeBreakup: [
                    { startRank: 1, endRank: 1, amount: tour.economics.entryFee * 2 * 0.9, percentage: 100 }
                ],
                isGuaranteed: false,
                joinedUserIds: [],
                status: 'OPEN'
            });
        });

        return contests;
    }

    private static generatePrizeBreakup(pool: number, spots: number, type: string): any[] {
        if (type === 'MEGA') {
            return [
                { startRank: 1, endRank: 1, amount: pool * 0.30, percentage: 30 },
                { startRank: 2, endRank: 2, amount: pool * 0.15, percentage: 15 },
                { startRank: 3, endRank: 3, amount: pool * 0.10, percentage: 10 },
                { startRank: 4, endRank: 10, amount: pool * 0.20 / 7, percentage: 20 / 7 },
                { startRank: 11, endRank: 50, amount: pool * 0.15 / 40, percentage: 15 / 40 },
                { startRank: 51, endRank: 200, amount: pool * 0.10 / 150, percentage: 10 / 150 },
            ];
        }
        return [];
    }
}
