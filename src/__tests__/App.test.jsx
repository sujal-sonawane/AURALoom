import { beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axios from 'axios'
import App from '../App'
import { PLAYLISTS_STORAGE_KEY } from '../utils/playlistUtils'

vi.mock('axios')

const MOCK_SONGS = [
  { id: 's01', title: 'Afterglow Avenue', artist: 'Mira Sol', genre: 'Indie Pop', duration: 214 },
  { id: 's02', title: 'Neon Monsoon', artist: 'The Paper Satellites', genre: 'Electronic', duration: 188 },
  { id: 's09', title: 'Velvet Transit', artist: 'Sora Fields', genre: 'Jazz', duration: 248 },
  { id: 's10', title: 'Midnight Postcard', artist: 'Luma Coast', genre: 'Lo-fi', duration: 162 },
]

describe('AURALoom Music Playlist Manager', () => {
  beforeEach(() => {
    cleanup()
    window.localStorage.clear()
    vi.clearAllMocks()
    axios.get.mockResolvedValue({ data: MOCK_SONGS })
  })

  it('loads songs from /songs.json via Axios with loading and retry states', async () => {
    const user = userEvent.setup()
    axios.get.mockRejectedValueOnce(new Error('Network offline'))

    render(<App />)
    expect(await screen.findByText('Could not load tracks')).toBeInTheDocument()

    let resolveRetry
    axios.get.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveRetry = resolve
        }),
    )

    await user.click(screen.getByRole('button', { name: 'Retry' }))
    expect(screen.getByRole('status', { name: /loading tracks/i })).toBeInTheDocument()

    resolveRetry({ data: MOCK_SONGS })

    expect(await screen.findByText('Afterglow Avenue')).toBeInTheDocument()
    expect(axios.get).toHaveBeenCalledWith('/songs.json')
    expect(screen.getByText('03:34')).toBeInTheDocument()
  })

  it('recovers gracefully when localStorage contains malformed JSON', async () => {
    window.localStorage.setItem(PLAYLISTS_STORAGE_KEY, '{not-valid-json')

    render(<App />)
    expect(await screen.findByText('Afterglow Avenue')).toBeInTheDocument()

    const user = userEvent.setup()
    const sidebar = screen.getByRole('complementary', { name: 'Primary navigation' })
    await user.click(within(sidebar).getByRole('button', { name: /your playlists/i }))
    expect(screen.getByText('Make room for a new mood.')).toBeInTheDocument()
  })

  it('searches by title/artist/genre, combines with genre filter, and resets no-results state', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByText('Afterglow Avenue')

    const sidebar = screen.getByRole('complementary', { name: 'Primary navigation' })
    await user.click(within(sidebar).getByRole('button', { name: /song library/i }))

    const searchInput = screen.getByLabelText('Search songs')
    await user.type(searchInput, 'Sora Fields')
    expect(screen.getByText('Velvet Transit')).toBeInTheDocument()
    expect(screen.queryByText('Neon Monsoon')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Electronic' }))
    expect(screen.getByText('Nothing in this frequency yet.')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Reset filters' }))
    expect(screen.getByText('Neon Monsoon')).toBeInTheDocument()
  })

  it('handles full playlist CRUD, duplicate prevention, move up/down, and localStorage persistence', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<App />)
    await screen.findByText('Afterglow Avenue')

    // Go to Your Playlists -> empty state -> create playlist
    const sidebar = screen.getByRole('complementary', { name: 'Primary navigation' })
    await user.click(within(sidebar).getByRole('button', { name: /your playlists/i }))
    expect(screen.getByText('Make room for a new mood.')).toBeInTheDocument()

    await user.click(within(sidebar).getByRole('button', { name: 'Create playlist' }))
    const createDialog = screen.getByRole('dialog')

    // Reject empty name
    await user.click(within(createDialog).getByRole('button', { name: 'Create playlist' }))
    expect(within(createDialog).getByRole('alert')).toHaveTextContent('Playlist name is required.')

    // Create valid playlist
    await user.type(within(createDialog).getByLabelText('Playlist name'), 'Night Loom')
    await user.click(within(createDialog).getByRole('button', { name: 'Create playlist' }))

    expect(screen.getByRole('heading', { name: 'Night Loom' })).toBeInTheDocument()

    // Reject case-insensitive duplicate name
    await user.click(within(sidebar).getByRole('button', { name: 'Create playlist' }))
    const dupDialog = screen.getByRole('dialog')
    await user.type(within(dupDialog).getByLabelText('Playlist name'), 'night loom')
    await user.click(within(dupDialog).getByRole('button', { name: 'Create playlist' }))
    expect(within(dupDialog).getByRole('alert')).toHaveTextContent(
      'A playlist with this name already exists.',
    )
    await user.click(within(dupDialog).getByRole('button', { name: 'Cancel' }))

    // Add songs via Song Library chooser and verify duplicate add is blocked
    await user.click(within(sidebar).getByRole('button', { name: /song library/i }))

    await user.click(screen.getByRole('button', { name: 'Add Afterglow Avenue to playlist' }))
    const addDialog1 = screen.getByRole('dialog')
    await user.click(within(addDialog1).getByRole('button', { name: /Night Loom/i }))
    expect(within(addDialog1).getByRole('button', { name: /Night Loom/i })).toBeDisabled()
    expect(within(addDialog1).getByText('Added')).toBeInTheDocument()
    await user.click(within(addDialog1).getByRole('button', { name: 'Done' }))

    await user.click(screen.getByRole('button', { name: 'Add Velvet Transit to playlist' }))
    const addDialog2 = screen.getByRole('dialog')
    await user.click(within(addDialog2).getByRole('button', { name: /Night Loom/i }))
    await user.click(within(addDialog2).getByRole('button', { name: 'Done' }))

    // Open Night Loom detail view
    await user.click(within(sidebar).getByRole('button', { name: /Night Loom/i }))
    const main = screen.getByRole('main')
    expect(within(main).getByText('2 songs · 8 min')).toBeInTheDocument()

    const moveUpFirst = within(main).getByRole('button', { name: 'Move Afterglow Avenue up' })
    const moveDownSecond = within(main).getByRole('button', { name: 'Move Velvet Transit down' })
    expect(moveUpFirst).toBeDisabled()
    expect(moveDownSecond).toBeDisabled()

    // Reorder Velvet Transit above Afterglow Avenue
    await user.click(within(main).getByRole('button', { name: 'Move Velvet Transit up' }))

    // Rename playlist without losing songs
    await user.click(within(main).getByRole('button', { name: 'Rename Night Loom' }))
    const renameDialog = screen.getByRole('dialog')
    const renameInput = within(renameDialog).getByLabelText('Playlist name')
    await user.clear(renameInput)
    await user.type(renameInput, 'Amber Drift')
    await user.click(within(renameDialog).getByRole('button', { name: 'Save name' }))
    expect(within(main).getByRole('heading', { name: 'Amber Drift' })).toBeInTheDocument()

    // Verify localStorage persistence across full remount
    const stored = JSON.parse(window.localStorage.getItem(PLAYLISTS_STORAGE_KEY))
    expect(stored[0].name).toBe('Amber Drift')
    expect(stored[0].songIds).toEqual(['s09', 's01'])

    unmount()
    render(<App />)
    await screen.findByText('Afterglow Avenue')

    const remountSidebar = screen.getByRole('complementary', { name: 'Primary navigation' })
    await user.click(within(remountSidebar).getByRole('button', { name: /Amber Drift/i }))
    const remountMain = screen.getByRole('main')
    expect(within(remountMain).getByRole('heading', { name: 'Amber Drift' })).toBeInTheDocument()
    expect(within(remountMain).getByText('2 songs · 8 min')).toBeInTheDocument()

    // Remove one song and confirm it stays in Song Library
    await user.click(
      within(remountMain).getByRole('button', { name: 'Remove Velvet Transit from Amber Drift' }),
    )
    expect(within(remountMain).getByText('1 song · 4 min')).toBeInTheDocument()

    await user.click(within(remountSidebar).getByRole('button', { name: /song library/i }))
    expect(within(remountMain).getByText('Velvet Transit')).toBeInTheDocument()

    // Delete playlist: first Cancel, then Confirm
    await user.click(within(remountSidebar).getByRole('button', { name: /Amber Drift/i }))
    await user.click(within(remountMain).getByRole('button', { name: 'Delete Amber Drift' }))
    const cancelDeleteDialog = screen.getByRole('dialog')
    await user.click(within(cancelDeleteDialog).getByRole('button', { name: 'Cancel' }))
    expect(within(remountMain).getByRole('heading', { name: 'Amber Drift' })).toBeInTheDocument()

    await user.click(within(remountMain).getByRole('button', { name: 'Delete Amber Drift' }))
    const confirmDeleteDialog = screen.getByRole('dialog')
    await user.click(within(confirmDeleteDialog).getByRole('button', { name: 'Delete playlist' }))
    await waitFor(() => {
      expect(within(remountMain).queryByRole('heading', { name: 'Amber Drift' })).not.toBeInTheDocument()
    })
  })

  it('navigates from Listen mood tile to filtered Library and from empty Playlist Detail back to Library', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByText('Afterglow Avenue')

    // Click Jazz mood tile on Listen view -> opens Song Library pre-filtered to Jazz
    await user.click(screen.getByRole('button', { name: /Jazz/i }))
    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { name: 'Song Library' })).toBeInTheDocument()
    expect(within(main).getByText('Velvet Transit')).toBeInTheDocument()
    expect(within(main).queryByText('Neon Monsoon')).not.toBeInTheDocument()

    // Create an empty playlist and verify Browse Song Library route works
    const sidebar = screen.getByRole('complementary', { name: 'Primary navigation' })
    await user.click(within(sidebar).getByRole('button', { name: 'Create playlist' }))
    const dialog = screen.getByRole('dialog')
    await user.type(within(dialog).getByLabelText('Playlist name'), 'Quiet Hours')
    await user.click(within(dialog).getByRole('button', { name: 'Create playlist' }))

    await user.click(within(sidebar).getByRole('button', { name: /Quiet Hours/i }))
    expect(within(main).getByText('Make room for a new mood.')).toBeInTheDocument()
    await user.click(within(main).getByRole('button', { name: 'Browse Song Library' }))
    expect(within(main).getByRole('heading', { name: 'Song Library' })).toBeInTheDocument()
  })

  it('simulates Now Playing controls (Play, Pause, Next, Previous)', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByText('Afterglow Avenue')

    const playerBar = screen.getByRole('contentinfo', { name: 'Now Playing' })
    expect(within(playerBar).getByText('No track selected')).toBeInTheDocument()
    expect(within(playerBar).getByText('Demo player')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Play Afterglow Avenue' }))
    expect(within(playerBar).getByText('Afterglow Avenue')).toBeInTheDocument()
    expect(within(playerBar).getByRole('button', { name: 'Pause' })).toBeInTheDocument()

    await user.click(within(playerBar).getByRole('button', { name: 'Next track' }))
    expect(within(playerBar).getByText('Neon Monsoon')).toBeInTheDocument()

    await user.click(within(playerBar).getByRole('button', { name: 'Previous track' }))
    expect(within(playerBar).getByText('Afterglow Avenue')).toBeInTheDocument()

    await user.click(within(playerBar).getByRole('button', { name: 'Pause' }))
    expect(within(playerBar).getByRole('button', { name: 'Play' })).toBeInTheDocument()
  })
})
