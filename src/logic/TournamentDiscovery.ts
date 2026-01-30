import { Tournament } from '../types';

export class TournamentDiscoveryEngine {
    static filterTournaments(
        tournaments: Tournament[],
        filters: {
            state?: string;
            district?: string;
            village?: string;
            maxEntryFee?: number;
            minPrizePool?: number;
            searchQuery?: string;
            userLocation?: { lat: number; lng: number };
        }
    ): Tournament[] {

        return tournaments.filter(t => {
            // Hierarchical location filter
            if (filters.state && t.location.state !== filters.state) return false;
            if (filters.district && t.location.district !== filters.district) return false;
            if (filters.village && t.location.village !== filters.village) return false;

            // Economic filters
            if (filters.maxEntryFee && t.economics.entryFee > filters.maxEntryFee) return false;
            if (filters.minPrizePool && t.economics.prizePool < filters.minPrizePool) return false;

            // Text search (name + location)
            if (filters.searchQuery) {
                const query = filters.searchQuery.toLowerCase();
                const searchable = `${t.name} ${t.location.village} ${t.location.groundName}`.toLowerCase();
                if (!searchable.includes(query)) return false;
            }

            return true;
        }).sort((a, b) => {
            // Trending sort: Higher fill percentage first
            const fillA = a.capacity.filledSpots / a.capacity.totalSpots;
            const fillB = b.capacity.filledSpots / b.capacity.totalSpots;
            return fillB - fillA;
        });
    }

    static calculateTrendingScore(tournament: Tournament): number {
        const fillRatio = tournament.capacity.filledSpots / tournament.capacity.totalSpots;
        const hoursUntilStart = (new Date(tournament.schedule.startDate).getTime() - Date.now()) / (1000 * 60 * 60);

        // Urgency factor: Starts sooner = more trending
        const urgencyFactor = hoursUntilStart < 24 ? 1.2 : hoursUntilStart < 72 ? 1.1 : 1.0;

        return fillRatio * 100 * urgencyFactor;
    }

    static mockDistanceCalculate(
        loc1: { lat: number; lng: number },
        loc2: { lat: number; lng: number }
    ): number {
        // Haversine formula simplified
        const R = 6371; // km
        const dLat = (loc2.lat - loc1.lat) * Math.PI / 180;
        const dLon = (loc2.lng - loc1.lng) * Math.PI / 180;
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(loc1.lat * Math.PI / 180) * Math.cos(loc2.lat * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    }
}
