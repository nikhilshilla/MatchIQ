import { Contest, ContestType, User, Wallet, FantasyTeam } from '../types';

export class ContestEconomics {
    // Generate realistic prize breakup
    static generatePrizeBreakup(
        prizePool: number,
        maxSpots: number,
        type: ContestType
    ): Contest['prizeBreakup'] {

        switch (type) {
            case ContestType.WINNER_TAKES_ALL:
                return [{
                    rankStart: 1,
                    rankEnd: 1,
                    amount: prizePool * 0.8, // 20% platform fee deducted earlier
                    percentage: 100
                }];

            case ContestType.HEAD_TO_HEAD:
                const winnerShare = prizePool * 0.9; // Winner gets 90%, platform 10%
                return [{
                    rankStart: 1,
                    rankEnd: 1,
                    amount: winnerShare,
                    percentage: 90
                }, {
                    rankStart: 2,
                    rankEnd: 2,
                    amount: 0, // Loser gets nothing in pure H2H
                    percentage: 0
                }];

            case ContestType.MEGA:
                // Progressive distribution: Top 50% win something
                const breakup = [];

                // Rank 1: 20%
                breakup.push({ rankStart: 1, rankEnd: 1, amount: prizePool * 0.20, percentage: 20 });

                // Rank 2: 10%
                breakup.push({ rankStart: 2, rankEnd: 2, amount: prizePool * 0.10, percentage: 10 });

                // Rank 3: 5%
                breakup.push({ rankStart: 3, rankEnd: 3, amount: prizePool * 0.05, percentage: 5 });

                // Top 10% get significant amounts
                // ... complex distribution logic would go here, simplified for demo

                return breakup;

            default:
                return [];
        }
    }

    static canJoinContest(
        contest: Contest,
        user: User,
        userExistingTeams: FantasyTeam[]
    ): { eligible: boolean; reason?: string } {

        if (contest.status !== 'OPEN') {
            return { eligible: false, reason: 'Contest is closed' };
        }

        if (contest.filledSpots >= contest.maxSpots) {
            return { eligible: false, reason: 'Contest is full' };
        }

        if (contest.joinedUserIds.includes(user.id)) {
            return { eligible: false, reason: 'Already joined with another team' };
        }

        if (user.wallet.totalBalance < contest.entryFee) {
            return { eligible: false, reason: 'Insufficient balance' };
        }

        return { eligible: true };
    }

    static deductEntryFee(wallet: Wallet, entryFee: number): Wallet {
        // Priority: Bonus (usable portion) -> Deposit -> Winnings
        // Demo: Assume 100% bonus usability for simplicity
        let remaining = entryFee;
        const newWallet = { ...wallet };

        // Deduct from bonus first
        if (newWallet.bonus >= remaining) {
            newWallet.bonus -= remaining;
            remaining = 0;
        } else {
            remaining -= newWallet.bonus;
            newWallet.bonus = 0;
        }

        // Then deposit
        if (remaining > 0 && newWallet.deposit >= remaining) {
            newWallet.deposit -= remaining;
            remaining = 0;
        } else if (remaining > 0) {
            remaining -= newWallet.deposit;
            newWallet.deposit = 0;
        }

        // Then winnings
        if (remaining > 0) {
            newWallet.winnings -= remaining;
        }

        newWallet.totalBalance = newWallet.deposit + newWallet.bonus + newWallet.winnings;
        return newWallet;
    }
}
