import { User, Tournament, Team, Player, Contest, FantasyTeam, SportType, PlayerRole, ContestType } from '../types';

class MockDatabaseClass {
    private users: User[] = [];
    private tournaments: Tournament[] = [];
    private teams: Team[] = [];
    private players: Player[] = [];
    private contests: Contest[] = [];
    public fantasyTeams: FantasyTeam[] = []; // Public for direct access in demo

    constructor() {
        this.seedData();
    }

    public seedData() { // Changed to public for ease of testing if needed
        // Seed Rajasthan State Tournaments
        this.tournaments = [
            {
                id: 't1',
                name: 'Jaipur Premier League 2024',
                sportType: SportType.CRICKET,
                location: {
                    state: 'Rajasthan',
                    district: 'Jaipur',
                    village: 'Sanganer',
                    groundName: 'Sawai Mansingh Stadium (Local)',
                    coordinates: { lat: 26.9, lng: 75.8 }
                },
                schedule: {
                    startDate: new Date(Date.now() + 86400000).toISOString(),
                    endDate: new Date(Date.now() + 172800000).toISOString(),
                    overs: 10
                },
                economics: {
                    entryFee: 49,
                    prizePool: 10000,
                    platformFeePercentage: 15
                },
                capacity: {
                    totalSpots: 200,
                    filledSpots: 156
                },
                status: 'UPCOMING',
                trendingScore: 78
            },
            {
                id: 't2',
                name: 'Jodhpur Village Championship',
                sportType: SportType.CRICKET,
                location: {
                    state: 'Rajasthan',
                    district: 'Jodhpur',
                    village: 'Mandore',
                    groundName: 'Mandore Ground',
                    coordinates: { lat: 26.35, lng: 73.03 }
                },
                schedule: {
                    startDate: new Date(Date.now() + 172800000).toISOString(),
                    endDate: new Date(Date.now() + 259200000).toISOString(),
                    overs: 20
                },
                economics: {
                    entryFee: 100,
                    prizePool: 25000,
                    platformFeePercentage: 12
                },
                capacity: {
                    totalSpots: 500,
                    filledSpots: 89
                },
                status: 'UPCOMING',
                trendingScore: 45
            }
        ];

        // Seed Teams for Tournament t1
        this.teams = [
            { id: 'team1', name: 'Sanganer Strikers', shortName: 'SGS', logo: '🔴', tournamentId: 't1' },
            { id: 'team2', name: 'Mansarovar Mavericks', shortName: 'MVM', logo: '🔵', tournamentId: 't1' }
        ];

        // Seed Players with realistic credits and skills
        this.players = [
            // Sanganer Strikers
            { id: 'p1', name: 'Rohan Sharma', role: PlayerRole.BAT, teamId: 'team1', credits: 9.5, baseSkillRating: 0.85, stats: { matches: 10, runs: 340, wickets: 0, average: 34.0 }, tournamentId: 't1' },
            { id: 'p2', name: 'Amit Patel', role: PlayerRole.BOWL, teamId: 'team1', credits: 8.5, baseSkillRating: 0.82, stats: { matches: 10, runs: 20, wickets: 15, average: 12.5 }, tournamentId: 't1' },
            { id: 'p3', name: 'Vikram Singh', role: PlayerRole.WK, teamId: 'team1', credits: 8.0, baseSkillRating: 0.75, stats: { matches: 10, runs: 180, wickets: 0, average: 22.5 }, tournamentId: 't1' },
            { id: 'p4', name: 'Deepak Kumar', role: PlayerRole.AR, teamId: 'team1', credits: 9.0, baseSkillRating: 0.80, stats: { matches: 10, runs: 150, wickets: 8, average: 25.0 }, tournamentId: 't1' },

            // Mansarovar Mavericks
            { id: 'p5', name: 'Suresh Raina', role: PlayerRole.BAT, teamId: 'team2', credits: 10.0, baseSkillRating: 0.92, stats: { matches: 10, runs: 420, wickets: 2, average: 42.0 }, tournamentId: 't1' },
            { id: 'p6', name: 'Mahesh Yadav', role: PlayerRole.BOWL, teamId: 'team2', credits: 8.5, baseSkillRating: 0.78, stats: { matches: 10, runs: 15, wickets: 12, average: 15.0 }, tournamentId: 't1' },
            { id: 'p7', name: 'Rajesh Nair', role: PlayerRole.WK, teamId: 'team2', credits: 8.5, baseSkillRating: 0.80, stats: { matches: 10, runs: 220, wickets: 0, average: 27.5 }, tournamentId: 't1' },
            { id: 'p8', name: 'Anil Gupta', role: PlayerRole.AR, teamId: 'team2', credits: 9.0, baseSkillRating: 0.83, stats: { matches: 10, runs: 200, wickets: 10, average: 30.0 }, tournamentId: 't1' }
        ];

        // Seed Contests
        this.contests = [
            {
                id: 'c1',
                tournamentId: 't1',
                type: ContestType.MEGA,
                entryFee: 49,
                prizePool: 8500, // After 15% platform fee
                maxSpots: 200,
                filledSpots: 156,
                joinedUserIds: [],
                prizeBreakup: [
                    { rankStart: 1, rankEnd: 1, amount: 3000, percentage: 35 },
                    { rankStart: 2, rankEnd: 2, amount: 1500, percentage: 17.6 },
                    { rankStart: 3, rankEnd: 3, amount: 750, percentage: 8.8 },
                    { rankStart: 4, rankEnd: 10, amount: 250, percentage: 2.9 },
                    { rankStart: 11, rankEnd: 50, amount: 50, percentage: 0.5 }
                ],
                status: 'OPEN'
            }
        ];
    }

    // CRUD Operations
    findUserByPhone(phone: string) {
        return this.users.find(u => u.phone === phone);
    }

    addUser(user: User) {
        this.users.push(user);
    }

    updateUser(user: User) {
        const idx = this.users.findIndex(u => u.id === user.id);
        if (idx !== -1) this.users[idx] = user;
    }

    getTournaments() { return this.tournaments; }
    getTeamsByTournament(tournamentId: string) {
        return this.teams.filter(t => t.tournamentId === tournamentId);
    }
    getPlayersByTournament(tournamentId: string) {
        return this.players.filter(p => p.tournamentId === tournamentId);
    }
    getContestsByTournament(tournamentId: string) {
        return this.contests.filter(c => c.tournamentId === tournamentId);
    }

    saveFantasyTeam(team: FantasyTeam) {
        this.fantasyTeams.push(team);
        // Update contest filled spots if joining
        if (team.contestId) {
            const contest = this.contests.find(c => c.id === team.contestId);
            if (contest && !contest.joinedUserIds.includes(team.userId)) {
                contest.joinedUserIds.push(team.userId);
                contest.filledSpots += 1;
            }
        }
    }
}

export const MockDatabase = new MockDatabaseClass();
