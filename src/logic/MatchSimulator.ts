import { LiveMatch, BallEvent, Player, PlayerRole } from '../types';

export interface SimulationConfig {
    overRate: number; // balls per minute simulation speed
    randomness: number; // 0-1, higher = more unpredictable
}

export class MatchSimulator {
    private match: LiveMatch;
    private players: Map<string, Player>;
    private config: SimulationConfig;
    private ballHistory: BallEvent[] = [];
    private subscribers: Array<(match: LiveMatch, event: BallEvent) => void> = [];
    private intervalId?: NodeJS.Timeout;

    constructor(match: LiveMatch, players: Player[], config: SimulationConfig = { overRate: 6, randomness: 0.5 }) {
        this.match = match;
        this.players = new Map(players.map(p => [p.id, p]));
        this.config = config;
    }

    subscribe(callback: (match: LiveMatch, event: BallEvent) => void) {
        this.subscribers.push(callback);
        return () => {
            this.subscribers = this.subscribers.filter(cb => cb !== callback);
        };
    }

    start() {
        if (this.intervalId) return;

        const ballInterval = (60 / this.config.overRate) * 1000; // ms between balls

        this.intervalId = setInterval(() => {
            this.simulateBall();
        }, ballInterval);
    }

    pause() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = undefined;
        }
    }

    simulateBall(): BallEvent {
        const striker = this.match.batsmen[0];
        const bowler = this.match.bowler;
        const strikerPlayer = this.players.get(striker)!;
        const bowlerPlayer = this.players.get(bowler)!;

        const outcome = this.calculateOutcome(strikerPlayer, bowlerPlayer);

        const event: BallEvent = {
            over: this.match.over,
            ball: this.match.ball,
            type: outcome.type,
            runs: outcome.runs,
            isWicket: outcome.isWicket,
            batsmanId: striker,
            bowlerId: bowler,
            timestamp: new Date(),
            commentary: this.generateCommentary(outcome, strikerPlayer, bowlerPlayer)
        };

        this.updateMatchState(event);
        this.ballHistory.push(event);
        this.subscribers.forEach(cb => cb(this.match, event));

        return event;
    }

    private calculateOutcome(batsman: Player, bowler: Player): {
        type: BallEvent['type'];
        runs: number;
        isWicket: boolean;
    } {
        const batSkill = batsman.skillIndex;
        const bowlSkill = bowler.skillIndex;
        const random = Math.random();

        // Probability distributions based on skills
        const wicketProb = 0.03 + (bowlSkill * 0.05) - (batSkill * 0.03);
        const boundaryProb = 0.15 * batSkill;
        const dotProb = 0.40 - (batSkill * 0.15);

        // Check for wicket
        if (random < wicketProb) {
            return { type: 'normal', runs: 0, isWicket: true };
        }

        // Check for wide/no-ball
        if (random < wicketProb + 0.05) {
            return { type: 'wide', runs: 1, isWicket: false };
        }

        // Normal ball outcomes
        const runRand = Math.random();
        let runs = 0;

        if (runRand < dotProb) runs = 0;
        else if (runRand < dotProb + 0.35) runs = 1;
        else if (runRand < dotProb + 0.48) runs = 2;
        else if (runRand < dotProb + 0.52) runs = 3;
        else if (runRand < dotProb + 0.52 + (boundaryProb * 0.7)) runs = 4;
        else runs = 6;

        return { type: 'normal', runs, isWicket: false };
    }

    private updateMatchState(event: BallEvent) {
        // Update score
        if (event.type === 'normal') {
            this.match.score.runs += event.runs;
            if (event.isWicket) this.match.score.wickets += 1;
        } else if (event.type === 'wide' || event.type === 'noball') {
            this.match.score.runs += event.runs + 1; // Extra + run(s)
        }

        // Update this over
        this.match.thisOver.push(event);

        // Update ball/over counters
        this.match.ball += 1;
        if (this.match.ball >= 6) {
            this.match.ball = 0;
            this.match.over += 1;
            this.match.thisOver = []; // Clear over
            // Rotate strike at end of over
            [this.match.batsmen[0], this.match.batsmen[1]] = [this.match.batsmen[1], this.match.batsmen[0]];
        } else if (event.runs % 2 === 1) {
            // Rotate strike on odd runs
            [this.match.batsmen[0], this.match.batsmen[1]] = [this.match.batsmen[1], this.match.batsmen[0]];
        }

        this.match.score.overs = `${this.match.over}.${this.match.ball}`;
    }

    private generateCommentary(event: BallEvent, batsman: Player, bowler: Player): string {
        if (event.isWicket) return `WICKET! ${batsman.name} is out! Excellent bowling by ${bowler.name}.`;
        if (event.runs === 6) return `SIX! ${batsman.name} sends it into the stands!`;
        if (event.runs === 4) return `FOUR! Beautiful boundary by ${batsman.name}.`;
        if (event.runs === 0) return `Dot ball. Good line and length by ${bowler.name}.`;
        return `${event.runs} run${event.runs > 1 ? 's' : ''}.`;
    }

    getCurrentState() {
        return { ...this.match };
    }
}
