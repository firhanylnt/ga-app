import { useBookingsStore } from '../stores/bookings'
import { useATKStore } from '../stores/atk'
import { useMasterDataStore } from '../stores/masterData'
import { useUsersStore } from '../stores/users'
import { useKeluhanStore } from '../stores/keluhan'

export function seedAll() {
  useBookingsStore().seed()
  useATKStore().seed()
  useMasterDataStore().seed()
  useUsersStore().seed()
  useKeluhanStore().seed()
}
