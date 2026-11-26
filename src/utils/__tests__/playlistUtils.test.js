import { describe, expect, it } from 'vitest'
import { formatDuration, formatPlaylistSummary } from '../formatters'
import {
  addSongToPlaylist,
  createPlaylist,
  extractGenres,
  filterSongs,
  getPlaylistDetails,
  removeSongFromPlaylist,
  reorderPlaylistSongs,
  validatePlaylistName,
} from '../playlistUtils'

describe('formatters', () => {
  it('formats seconds into mm:ss', () => {
    expect(formatDuration(0)).toBe('00:00')
    expect(formatDuration(65)).toBe('01:05')
    expect(formatDuration(224)).toBe('03:44')
    expect(formatDuration(-5)).toBe('00:00')
    expect(formatDuration(Number.NaN)).toBe('00:00')
  })

  it('formats playlist summary counts and minutes', () => {
    expect(formatPlaylistSummary(0, 0)).toBe('0 songs · 0 min')
    expect(formatPlaylistSummary(1, 45)).toBe('1 song · < 1 min')
    expect(formatPlaylistSummary(1, 240)).toBe('1 song · 4 min')
    expect(formatPlaylistSummary(8, 1920)).toBe('8 songs · 32 min')
  })
})

describe('playlistUtils', () => {
  const existing = [
    { id: 'pl-1', name: 'Chill Vibes', songIds: ['s1', 's2'] },
    { id: 'pl-2', name: 'Workout', songIds: [] },
  ]

  it('validates required and case-insensitively unique playlist names', () => {
    expect(validatePlaylistName('', existing)).toBe('Playlist name is required.')
    expect(validatePlaylistName('   ', existing)).toBe('Playlist name is required.')
    expect(validatePlaylistName('chill vibes', existing)).toBe(
      'A playlist with this name already exists.',
    )
    expect(validatePlaylistName('Chill Vibes', existing, 'pl-1')).toBe('')
    expect(validatePlaylistName('a'.repeat(51), existing)).toContain('50 characters')
    expect(validatePlaylistName('Night Drive', existing)).toBe('')
  })

  it('prevents duplicate songs when adding to a playlist', () => {
    const playlist = createPlaylist('Roadtrip', ['s1'])
    const afterFirstAdd = addSongToPlaylist(playlist, 's2')
    expect(afterFirstAdd.songIds).toEqual(['s1', 's2'])

    const afterDuplicateAdd = addSongToPlaylist(afterFirstAdd, 's2')
    expect(afterDuplicateAdd.songIds).toEqual(['s1', 's2'])
    expect(afterDuplicateAdd).toBe(afterFirstAdd)
  })

  it('removes and reorders songs safely', () => {
    const playlist = { id: 'pl-1', name: 'Test', songIds: ['s1', 's2', 's3'] }
    expect(reorderPlaylistSongs(playlist, 0, 2).songIds).toEqual(['s2', 's3', 's1'])
    expect(reorderPlaylistSongs(playlist, 2, 1).songIds).toEqual(['s1', 's3', 's2'])
    expect(reorderPlaylistSongs(playlist, 0, -1).songIds).toEqual(['s1', 's2', 's3'])
    expect(removeSongFromPlaylist(playlist, 's2').songIds).toEqual(['s1', 's3'])
  })

  it('filters songs by search query and genre', () => {
    const songs = [
      { id: '1', title: 'Neon Horizon', artist: 'Mina Vance', genre: 'Synthwave', duration: 224 },
      { id: '2', title: 'Warm Vinyl', artist: 'Koda Tape', genre: 'Lo-Fi', duration: 178 },
    ]
    expect(extractGenres(songs)).toEqual(['All', 'Lo-Fi', 'Synthwave'])
    expect(filterSongs(songs, 'mina', 'All')).toHaveLength(1)
    expect(filterSongs(songs, '', 'Lo-Fi')).toHaveLength(1)
    expect(filterSongs(songs, 'mina', 'Lo-Fi')).toHaveLength(0)

    const details = getPlaylistDetails(
      { id: 'p', name: 'Mix', songIds: ['1', '2', 'missing'] },
      { 1: songs[0], 2: songs[1] },
    )
    expect(details.songCount).toBe(2)
    expect(details.totalSeconds).toBe(402)
  })
})
