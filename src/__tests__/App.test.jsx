import { beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axios from 'axios'
import App from '../App'
import { PLAYLISTS_STORAGE_KEY } from '../utils/storage'

vi.mock('axios')

const MOCK_SONGS = [
  { id: 'song-01', title: 'Neon Horizon', artist: 'Mina Vance', genre: 'Synthwave', duration: 224 },
  { id: 'song-07', title: 'Rain on Windowpane', artist: 'Nori Beats', genre: 'Lo-Fi', duration: 164 },
  { id: 'song-13', title: 'Blue Note Express', artist: 'Marcus Thorne Quartet', genre: 'Jazz', duration: 312 },
  { id: 'song-04', title: 'Paper Lanterns', artist: 'Clara Bennett', genre: 'Indie Pop', duration: 205 },
]

describe('Music Playlist Manager App', () => {
  beforeEach(() => {
    cleanup()
    window.localStorage.clear()
    vi.clearAllMocks()
    axios.get.mockResolvedValue({ data: MOCK_SONGS })
  })

  it('shows loading state and renders songs loaded with Axios', async () => {
    let resolveRequest
    axios.get.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveRequest = resolve
        }),
    )

    render(<App />)
    expect(screen.getByRole('status', { name: /loading songs/i })).toBeInTheDocument()

    resolveRequest({ data: MOCK_SONGS })

    expect(await screen.findByText('Paper Lanterns')).toBeInTheDocument()
    expect(axios.get).toHaveBeenCalledWith('/songs.json')
    expect(screen.getAllByText('03:44').length).toBeGreaterThan(0)
  })

  it('handles song fetch error and recovers on retry', async () => {
    const user = userEvent.setup()
    axios.get.mockRejectedValueOnce(new Error('Network error'))

    render(<App />)
    expect(await screen.findByText('Failed to load song library')).toBeInTheDocument()

    axios.get.mockResolvedValueOnce({ data: MOCK_SONGS })
    await user.click(screen.getByRole('button', { name: /try again/i }))
    expect(await screen.findByText('Paper Lanterns')).toBeInTheDocument()
  })

  it('filters by search and genre and displays no-results state', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByText('Paper Lanterns')

    const librarySection = screen.getByRole('region', { name: 'Song Library' })
    const searchInput = within(librarySection).getByLabelText('Search songs')

    await user.type(searchInput, 'Clara')
    expect(within(librarySection).getByText('Paper Lanterns')).toBeInTheDocument()
    expect(within(librarySection).queryByText('Rain on Windowpane')).not.toBeInTheDocument()

    await user.click(within(librarySection).getByRole('button', { name: 'Jazz' }))
    expect(within(librarySection).getByText('No matching songs')).toBeInTheDocument()

    await user.click(within(librarySection).getByRole('button', { name: 'Reset Filters' }))
    expect(within(librarySection).getByText('Rain on Windowpane')).toBeInTheDocument()
  })

  it('creates, validates uniqueness, renames, deletes playlists, and persists across reload', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<App />)
    await screen.findByText('Paper Lanterns')

    // Open Create Playlist modal
    await user.click(screen.getByRole('button', { name: /new playlist/i }))
    const dialog = screen.getByRole('dialog')

    // Empty name validation
    await user.click(within(dialog).getByRole('button', { name: /create playlist/i }))
    expect(within(dialog).getByRole('alert')).toHaveTextContent('Playlist name is required.')

    // Duplicate name validation against starter playlist
    const nameInput = within(dialog).getByLabelText('Playlist Name')
    await user.type(nameInput, 'late night focus')
    await user.click(within(dialog).getByRole('button', { name: /create playlist/i }))
    expect(within(dialog).getByRole('alert')).toHaveTextContent(
      'A playlist with this name already exists.',
    )

    // Valid unique name creates empty playlist
    await user.clear(nameInput)
    await user.type(nameInput, 'Morning Coffee')
    await user.click(within(dialog).getByRole('button', { name: /create playlist/i }))

    const detailSection = screen.getByRole('region', { name: 'Active Playlist Details' })
    expect(within(detailSection).getByRole('heading', { name: 'Morning Coffee' })).toBeInTheDocument()
    expect(within(detailSection).getByText('This playlist is empty')).toBeInTheDocument()

    // Rename playlist
    await user.click(within(detailSection).getByRole('button', { name: 'Rename Morning Coffee' }))
    const renameDialog = screen.getByRole('dialog')
    const renameInput = within(renameDialog).getByLabelText('Playlist Name')
    await user.clear(renameInput)
    await user.type(renameInput, 'Sunday Jazz')
    await user.click(within(renameDialog).getByRole('button', { name: /save name/i }))

    expect(within(detailSection).getByRole('heading', { name: 'Sunday Jazz' })).toBeInTheDocument()

    // Add song from library and verify duplicate add is blocked
    const librarySection = screen.getByRole('region', { name: 'Song Library' })
    await user.click(
      within(librarySection).getByRole('button', { name: 'Add Paper Lanterns to Sunday Jazz' }),
    )
    expect(
      within(librarySection).getByRole('button', {
        name: 'Paper Lanterns is already in Sunday Jazz',
      }),
    ).toBeDisabled()
    expect(within(detailSection).getByText('1 song · 3 min')).toBeInTheDocument()

    // Add a second song and test reordering via Move Up and Drag & Drop
    await user.click(
      within(librarySection).getByRole('button', { name: 'Add Blue Note Express to Sunday Jazz' }),
    )
    expect(within(detailSection).getByText('2 songs · 9 min')).toBeInTheDocument()

    await user.click(within(detailSection).getByRole('button', { name: 'Move Blue Note Express up' }))

    let saved = JSON.parse(window.localStorage.getItem(PLAYLISTS_STORAGE_KEY))
    expect(saved.find((p) => p.name === 'Sunday Jazz').songIds).toEqual(['song-13', 'song-04'])

    // Drag first item onto second item to swap back
    const draggableRows = detailSection.querySelectorAll('[draggable="true"]')
    const dataTransfer = {
      effectAllowed: '',
      dropEffect: '',
      setData: vi.fn(),
      getData: () => '0',
    }
    fireEvent.dragStart(draggableRows[0], { dataTransfer })
    fireEvent.dragOver(draggableRows[1], { dataTransfer })
    fireEvent.drop(draggableRows[1], { dataTransfer })
    fireEvent.dragEnd(draggableRows[0])

    saved = JSON.parse(window.localStorage.getItem(PLAYLISTS_STORAGE_KEY))
    expect(saved.find((p) => p.name === 'Sunday Jazz').songIds).toEqual(['song-04', 'song-13'])

    // Remove a song and verify it can be re-added
    await user.click(
      within(detailSection).getByRole('button', { name: 'Remove Blue Note Express from Sunday Jazz' }),
    )
    expect(within(detailSection).getByText('1 song · 3 min')).toBeInTheDocument()

    unmount()
    render(<App />)
    await screen.findAllByText('Paper Lanterns')
    const remountedDetail = screen.getByRole('region', { name: 'Active Playlist Details' })
    expect(within(remountedDetail).getByRole('heading', { name: 'Sunday Jazz' })).toBeInTheDocument()
    expect(within(remountedDetail).getByText('1 song · 3 min')).toBeInTheDocument()

    // Delete with confirmation
    await user.click(within(remountedDetail).getByRole('button', { name: 'Delete Sunday Jazz' }))
    const deleteDialog = screen.getByRole('dialog')
    await user.click(within(deleteDialog).getByRole('button', { name: /delete playlist/i }))
    await waitFor(() => {
      expect(screen.queryByRole('heading', { name: 'Sunday Jazz' })).not.toBeInTheDocument()
    })
  })

  it('supports adding songs to any playlist via AddToPlaylistModal and deleting all playlists', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<App />)
    await screen.findByText('Paper Lanterns')

    const librarySection = screen.getByRole('region', { name: 'Song Library' })
    await user.click(
      within(librarySection).getByRole('button', { name: 'Add Paper Lanterns to a playlist' }),
    )

    const modal = screen.getByRole('dialog')
    await user.type(within(modal).getByPlaceholderText(/create new playlist/i), 'Indie Gems')
    await user.click(within(modal).getByRole('button', { name: 'Create' }))

    const detailSection = screen.getByRole('region', { name: 'Active Playlist Details' })
    expect(within(detailSection).getByRole('heading', { name: 'Indie Gems' })).toBeInTheDocument()
    expect(within(detailSection).getByText('1 song · 3 min')).toBeInTheDocument()

    // Delete both playlists and verify empty state persists across refresh
    const playlistsSection = screen.getByRole('region', { name: 'Playlists' })
    await user.click(within(playlistsSection).getByRole('button', { name: 'Delete Indie Gems' }))
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: /delete playlist/i }))

    await user.click(within(playlistsSection).getByRole('button', { name: 'Delete Late Night Focus' }))
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: /delete playlist/i }))

    expect(screen.getByText('No playlists yet')).toBeInTheDocument()
    expect(screen.getByText('No playlist selected')).toBeInTheDocument()

    unmount()
    render(<App />)
    await screen.findByText('Paper Lanterns')
    expect(screen.getByText('No playlists yet')).toBeInTheDocument()
  })

  it('controls playback in the Now Playing bar (Play, Pause, Next, Previous)', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByText('Paper Lanterns')

    const playerBar = screen.getByRole('contentinfo', { name: 'Now Playing' })
    expect(within(playerBar).getByText('Nothing playing')).toBeInTheDocument()

    const librarySection = screen.getByRole('region', { name: 'Song Library' })
    await user.click(within(librarySection).getByRole('button', { name: 'Play Neon Horizon' }))

    expect(within(playerBar).getByText('Neon Horizon')).toBeInTheDocument()
    expect(within(playerBar).getByRole('button', { name: 'Pause' })).toBeInTheDocument()

    await user.click(within(playerBar).getByRole('button', { name: 'Next track' }))
    expect(within(playerBar).getByText('Rain on Windowpane')).toBeInTheDocument()

    await user.click(within(playerBar).getByRole('button', { name: 'Previous track' }))
    expect(within(playerBar).getByText('Neon Horizon')).toBeInTheDocument()

    await user.click(within(playerBar).getByRole('button', { name: 'Pause' }))
    expect(within(playerBar).getByRole('button', { name: 'Play' })).toBeInTheDocument()
  })
})
