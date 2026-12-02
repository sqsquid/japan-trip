import { SAMPLE_TRIP } from '../data/sampleData'
import type { TripData } from '../types/trip'

export const STORAGE_KEY = 'japan-trip-gunma-tokyo-v1'

/**
 * Local persistence layer.
 * Structured so a Supabase adapter can later replace getTrip/saveTrip
 * without changing UI components.
 */
export interface TripRepository {
  getTrip: () => Promise<TripData>
  saveTrip: (data: TripData) => Promise<void>
  resetTrip: () => Promise<TripData>
}

function mergeWithSample(stored: Partial<TripData> | null): TripData {
  if (!stored || stored.version !== SAMPLE_TRIP.version) {
    return structuredClone(SAMPLE_TRIP)
  }

  return {
    ...structuredClone(SAMPLE_TRIP),
    ...stored,
    days: stored.days?.length ? stored.days : structuredClone(SAMPLE_TRIP.days),
    locations: stored.locations?.length
      ? stored.locations
      : structuredClone(SAMPLE_TRIP.locations),
    foods: stored.foods?.length ? stored.foods : structuredClone(SAMPLE_TRIP.foods),
    souvenirs: stored.souvenirs?.length
      ? stored.souvenirs
      : structuredClone(SAMPLE_TRIP.souvenirs),
    checklist: stored.checklist?.length
      ? stored.checklist
      : structuredClone(SAMPLE_TRIP.checklist),
    accommodations: stored.accommodations?.length
      ? stored.accommodations
      : structuredClone(SAMPLE_TRIP.accommodations),
    transport: stored.transport?.length
      ? stored.transport
      : structuredClone(SAMPLE_TRIP.transport),
    emergencyContacts: stored.emergencyContacts?.length
      ? stored.emergencyContacts
      : structuredClone(SAMPLE_TRIP.emergencyContacts),
    shoppingSpots: stored.shoppingSpots?.length
      ? stored.shoppingSpots
      : structuredClone(SAMPLE_TRIP.shoppingSpots),
    foodTried: stored.foodTried ?? {},
    souvenirsBought: stored.souvenirsBought ?? {},
    checklistDone: stored.checklistDone ?? {},
    flight: stored.flight ?? structuredClone(SAMPLE_TRIP.flight),
    workshop: stored.workshop ?? structuredClone(SAMPLE_TRIP.workshop),
  }
}

export const localTripRepository: TripRepository = {
  async getTrip() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return structuredClone(SAMPLE_TRIP)
      return mergeWithSample(JSON.parse(raw) as Partial<TripData>)
    } catch {
      return structuredClone(SAMPLE_TRIP)
    }
  },

  async saveTrip(data: TripData) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  },

  async resetTrip() {
    const fresh = structuredClone(SAMPLE_TRIP)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh))
    return fresh
  },
}

/** Future: export const supabaseTripRepository: TripRepository = { ... } */
export const tripRepository: TripRepository = localTripRepository
