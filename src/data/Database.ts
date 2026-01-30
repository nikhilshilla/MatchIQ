import { SeedDataGenerator } from './SeedData';
import { User, Tournament, Contest, Team, Player } from '../types';

class Database {
    private users: User[] = [];
    private tournaments: Tournament[] = [];
    private contests: Contest[] = [];
    private teams: Team[] = [];
    private players: Player[] = [];

    constructor() {
        this.tournaments = SeedDataGenerator.generateTournaments();
        const tournamentIds = this.tournaments.map(t => t.id);
        this.teams = SeedDataGenerator.generateTeams(tournamentIds);
        this.players = SeedDataGenerator.generatePlayers(this.teams);
        this.contests = SeedDataGenerator.generateContests(this.tournaments);
    }

    findUserByPhone(phone: string) {
        return this.users.find(u => u.phone === phone);
    }

    findUserById(id: string) {
        return this.users.find(u => u.id === id);
    }

    addUser(user: User) {
        this.users.push(user);
    }

    updateUser(user: User) {
        const index = this.users.findIndex(u => u.id === user.id);
        if (index !== -1) {
            this.users[index] = user;
        }
    }

    getTournament(id: string) {
        return this.tournaments.find(t => t.id === id);
    }

    getContestsByTournament(id: string) {
        return this.contests.filter(c => c.tournamentId === id);
    }

    getAllTournaments() {
        return this.tournaments;
    }

    getPlayersByTournament(tournamentId: string) {
        return this.players.filter(p => p.tournamentId === tournamentId);
    }

    getTeamsByTournament(tournamentId: string) {
        return this.teams.filter(t => t.tournamentId === tournamentId);
    }

    getTournaments() {
        return this.tournaments;
    }
    // Existing methods...

    getUpcomingMatches(): Tournament[] {
        return this.tournaments.filter(t => t.status === 'UPCOMING').slice(0, 5);
    }

    getUserMatches(userId: string): Tournament[] {
        // Return first 2 as "My Matches" for demo as requested
        return this.tournaments.slice(0, 2);
    }

    getLeaderboard(matchId: string): any[] {
        return Array.from({ length: 20 }, (_, i) => ({
            userId: `user_${i}`,
            teamId: `team_${i}`,
            userName: `Player ${i + 1}`,
            points: 500 - (i * 15),
            rank: i + 1,
            prize: i < 10 ? 10000 - (i * 1000) : 0,
            lastBallPoints: Math.floor(Math.random() * 20)
        }));
    }

    createWithdrawalRequest(data: any) {
        // Mock withdrawal logic
        const user = this.findUserById(data.userId);
        if (user) {
            user.wallet.winnings -= data.amount;
            this.updateUser(user);
        }
    }

    getUserTransactions(userId: string) {
        return [
            { id: 1, type: 'CREDIT', description: 'Welcome Bonus', amount: 50, date: new Date() },
            { id: 2, type: 'CREDIT', description: 'Refunded', amount: 100, date: new Date() },
            { id: 3, type: 'DEBIT', description: 'Joined Contest', amount: 49, date: new Date() }
        ];
    }

    getUserKYC(userId: string) {
        return { status: 'PENDING' };
    }

    updateUserKYC(userId: string, data: any) {
        // Mock update KYC
    }

    joinContest(contestId: string, userId: string, entryFee: number) {
        const contest = this.contests.find(c => c.id === contestId);
        if (contest) {
            contest.joinedUserIds.push(userId);
            contest.currentEntries += 1;
        }
        // Deduct money
        const user = this.findUserById(userId);
        if (user) {
            user.wallet.deposit -= entryFee;
            this.updateUser(user);
        }
    }
}

export const MockDatabase = new Database();
