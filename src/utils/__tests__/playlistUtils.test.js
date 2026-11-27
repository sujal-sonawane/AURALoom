import { describe, expect, it } from 'vitest'
import {
  formatPlaylistDuration,
  formatPlaylistSummary,
  formatSongDuration,
} from '../formatDuration'
import {
  addSongToPlaylistRecord,
  createPlaylistRecord,
  extractGenres,
  filterSongs,
  getPlaylistStats,
  hasSongInPlaylist,
  removeSongFromPlaylistRecord,
  renamePlaylistRecord,
  reorderPlaylistSongsRecord,
  validatePlaylistName,
} from '../playlistUtils'

describe('formatDuration', () => {
  it('formats song duration into mm:ss', () => {
    expect(formatSongDuration(0)).toBe('00:00')
    expect(formatSongDuration(65)).toBe('01:05')
    expect(formatSongDuration(214)).toBe('03:34')
    expect(formatSongDuration(-10)).toBe('00:00')
    expect(formatSongDuration(Number.NaN)).toBe('00:00')
  })

  it('formats playlist duration including hour rollups and summaries', () => {
    expect(formatPlaylistDuration(0)).toBe('0 min')
    expect(formatPlaylistDuration(45)).toBe('< 1 min')
    expect(formatPlaylistDuration(1920)).toBe('32 min')
    expect(formatPlaylistDuration(4320)).toBe('1 hr 12 min')
    expect(formatPlaylistDuration(3600)).toBe('1 hr')

    expect(formatPlaylistSummary(0, 0)).toBe('0 songs · 0 min')
    expect(formatPlaylistSummary(1, 214)).toBe('1 song · 4 min')
    expect(formatPlaylistSummary(8, 1920)).toBe('8 songs · 32 min')
  })
})

describe('playlistUtils', () => {
  const existing = [
    createPlaylistRecord('After Hours', ['s01', 's02']),
    createPlaylistRecord('Morning Coffee', []),
  ]

  it('validates required and case-insensitively unique playlist names', () => {
    expect(validatePlaylistName('', existing)).toBe('Playlist name is required.')
    expect(validatePlaylistName('   ', existing)).toBe('Playlist name is required.')
    expect(validatePlaylistName('after hours', existing)).toBe(
      'A playlist with this name already exists.',
    )
    expect(validatePlaylistName('After Hours', existing, existing[0].id)).toBe('')
    expect(validatePlaylistName('x'.repeat(51), existing)).toContain('50 characters')
    expect(validatePlaylistName('Solar Drift', existing)).toBe('')
  })

  it('prevents duplicate song IDs and updates timestamps immutably', () => {
    const playlist = createPlaylistRecord('Test Mix', ['s01'])
    expect(hasSongInPlaylist(playlist, 's01')).toBe(true)
    expect(hasSongInPlaylist(playlist, 's02')).toBe(false)

    const updated = addSongToPlaylistRecord(playlist, 's02')
    expect(updated.songIds).toEqual(['s01', 's02'])
    expect(playlist.songIds).toEqual(['s01'])

    const duplicateAttempt = addSongToPlaylistRecord(updated, 's02')
    expect(duplicateAttempt).toBe(updated)
  })

  it('renames, removes, and reorders songs cleanly', () => {
    const playlist = createPlaylistRecord('Original', ['s01', 's02', 's03'])
    const renamed = renamePlaylistRecord(playlist, '  Renamed Mix  ')
    expect(renamed.name).toBe('Renamed Mix')
    expect(renamed.songIds).toEqual(['s01', 's02', 's03'])

    const reordered = reorderPlaylistSongsRecord(renamed, 0, 2)
    expect(reordered.songIds).toEqual(['s02', 's03', 's01'])
    expect(reorderPlaylistSongsRecord(reordered, 0, -1).songIds).toEqual(['s02', 's03', 's01'])

    const removed = removeSongFromPlaylistRecord(reordered, 's03')
    expect(removed.songIds).toEqual(['s02', 's01'])
  })

  it('computes playlist stats and filters songs by search and genre', () => {
    const songs = [
      { id: 's01', title: 'Afterglow Avenue', artist: 'Mira Sol', genre: 'Indie Pop', duration: 214 },
      { id: 's09', title: 'Velvet Transit', artist: 'Sora Fields', genre: 'Jazz', duration: 248 },
    ]
    expect(extractGenres(songs)).toEqual(['All genres', 'Indie Pop', 'Jazz'])
    expect(filterSongs(songs, 'mira', 'All genres')).toHaveLength(1)
    expect(filterSongs(songs, '', 'Jazz')).toHaveLength(1)
    expect(filterSongs(songs, 'mira', 'Jazz')).toHaveLength(0)

    const stats = getPlaylistStats({ id: 'pl', name: 'Mix', songIds: ['s01', 's09', 'unknown'] }, songs)
    expect(stats.songCount).toBe(2)
    expect(stats.totalSeconds).toBe(462)
  })
})
