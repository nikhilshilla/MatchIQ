export enum UserRole {
    USER = 'user',
    SCORER = 'scorer',
    ADMIN = 'admin'
}

export enum MatchStatus {
    UPCOMING = 'UPCOMING',
    LIVE = 'LIVE',
    COMPLETED = 'COMPLETED',
    ABANDONED = 'ABANDONED'
}

export enum KYCStatus {
    PENDING = 'PENDING',
    IN_PROGRESS = 'IN_PROGRESS',
    VERIFIED = 'VERIFIED',
    REJECTED = 'REJECTED'
}

export interface KYCDetails {
    status: KYCStatus;
    panNumber?: string;
    aadhaarNumber?: string;
    bankAccount?: {
        accountNumber: string;
        ifscCode: string;
        bankName: string;
        accountHolderName: string;
    };
    upiId?: string;
    documentsUploaded: boolean;
    verifiedAt?: string;
}

export interface WithdrawalRequest {
    id: string;
    userId: string;
    amount: number;
    method: 'BANK' | 'UPI';
    status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'REJECTED';
    requestedAt: string;
    processedAt?: string;
    utrNumber?: string;
    reason?: string;
}

export interface UserMatchEntry {
    id: string;
    userId: string;
    tournamentId: string;
    contestId: string;
    teamId: string;
    entryFee: number;
    status: MatchStatus;
    joinedAt: string;
    finalPoints: number;
    finalRank: number;
    winnings: number;
    livePoints: number;
    currentRank: number;
}

export interface PlayerFilter {
    role?: PlayerRole | 'ALL';
    teamId?: string | 'ALL';
    searchQuery?: string;
    sortBy: 'CREDITS' | 'POINTS' | 'NAME';
}

export enum PlayerRole {
    WK = 'WK',    // Wicket Keeper
    BAT = 'BAT',  // Batsman
    AR = 'AR',    // All-Rounder
    BOWL = 'BOWL' // Bowler
}

export enum ContestType {
    HEAD_TO_HEAD = 'H2H',
    MEGA = 'MEGA',
    WINNER_TAKES_ALL = 'WTA',
    PRIVATE = 'PRIVATE',
    FREE = 'FREE'
}

// Custom Error Types
export class ValidationError extends Error {
    constructor(message: string, public code: string) {
        super(message);
        this.name = 'ValidationError';
    }
}

export class InsufficientBalanceError extends Error {
    constructor(message: string = 'Insufficient wallet balance') {
        super(message);
        this.name = 'InsufficientBalanceError';
    }
}

export interface User {
    id: string;
    phone: string;
    name: string;
    role: UserRole;
    wallet: Wallet;
    stats: {
        matchesPlayed: number;
        totalWinnings: number;
        winRate: number;
    };
    createdAt: string;
}

export interface Wallet {
    deposit: number;
    winnings: number;
    bonus: number;
    get total(): number;
    get usable(): number; // Bonus has restrictions
}

export interface Location {
    state: string;
    district: string;
    village: string;
    groundName: string;
    coordinates: {
        latitude: number;
        longitude: number;
    };
}

export interface Tournament {
    id: string;
    name: string;
    sportType: 'CRICKET' | 'FOOTBALL' | 'KABADDI';
    location: Location;
    schedule: {
        startDate: Date;
        endDate: Date;
        overs: number;
        matchDuration: number; // minutes
    };
    economics: {
        entryFee: number;
        prizePool: number;
        platformFeePercent: number;
        firstPrize: number;
    };
    capacity: {
        totalSpots: number;
        filledSpots: number;
        waitlist: number;
    };
    status: 'UPCOMING' | 'LIVE' | 'COMPLETED' | 'CANCELLED';
    tags: string[]; // e.g., ['Verified', 'High-Prize', 'Beginner-Friendly']
    trendingScore: number; // 0-100
    image?: string;
}

export interface Team {
    id: string;
    tournamentId: string;
    name: string;
    shortName: string;
    logo: string;
    color: string;
    players: string[]; // Player IDs
}

export interface Player {
    id: string;
    tournamentId: string;
    teamId: string;
    name: string;
    role: PlayerRole;
    credits: number; // 7.0 - 11.0
    skillIndex: number; // 0.0 - 1.0 (simulation weight)
    form: 'Excellent' | 'Good' | 'Average' | 'Poor';
    stats: {
        matches: number;
        runs: number;
        wickets: number;
        average: number;
        strikeRate: number;
        economy?: number;
    };
    image?: string;
    isInjured: boolean;
    isPlaying?: boolean;
}

export interface FantasyTeam {
    id: string;
    userId: string;
    tournamentId: string;
    contestId?: string;
    players: SelectedPlayer[];
    captainId: string;
    viceCaptainId: string;
    totalCredits: number;
    createdAt: Date;
    updatedAt: Date;
    status: 'DRAFT' | 'SUBMITTED' | 'LIVE' | 'COMPLETED';
    finalPoints: number;
    finalRank: number;
    winnings: number;
}

export interface SelectedPlayer {
    playerId: string;
    points: number;
    isCaptain: boolean;
    isViceCaptain: boolean;
}

export interface Contest {
    id: string;
    tournamentId: string;
    name: string;
    type: ContestType;
    entryFee: number;
    prizePool: number;
    maxEntries: number;
    currentEntries: number;
    prizeBreakup: PrizeBreakup[];
    isGuaranteed: boolean;
    joinedUserIds: string[];
    status: 'OPEN' | 'CLOSED' | 'LIVE' | 'COMPLETED';
    winnerId?: string;
}

export interface PrizeBreakup {
    startRank: number;
    endRank: number;
    amount: number;
    percentage: number;
}

export interface LiveMatch {
    id: string;
    tournamentId: string;
    inning: number;
    over: number;
    ball: number;
    battingTeamId: string;
    bowlingTeamId: string;
    score: {
        runs: number;
        wickets: number;
        overs: string;
    };
    batsmen: [string, string]; // Player IDs [striker, non-striker]
    bowler: string;
    thisOver: BallEvent[];
    playerStats: Record<string, PlayerMatchStats>;
    fantasyUpdates: Record<string, number>; // UserID -> Points
}

export interface BallEvent {
    over: number;
    ball: number;
    type: 'normal' | 'wide' | 'noball' | 'wicket' | 'bye' | 'legbye';
    runs: number;
    isWicket: boolean;
    batsmanId: string;
    bowlerId: string;
    timestamp: Date;
    commentary: string;
}

export interface PlayerMatchStats {
    playerId: string;
    runs: number;
    balls: number;
    fours: number;
    sixes: number;
    wickets: number;
    overs: number;
    runsConceded: number;
    maidens: number;
    catches: number;
    stumpings: number;
    runOuts: number;
}

export interface LeaderboardEntry {
    userId: string;
    teamId: string;
    userName: string;
    points: number;
    rank: number;
    prize: number;
    lastBallPoints: number;
}
