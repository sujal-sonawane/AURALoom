import { beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axios from 'axios'
import App from '../App'
import { PLAYLISTS_STORAGE_KEY } from '../utils/playlistUtils'

vi.mock('axios')

const MOCK_SONGS = [
  {
    id: 's01',
    title: 'Afterglow Avenue',
    artist: 'Mira Sol',
    genre: 'Indie Pop',
    duration: 214,
    coverArt: '/artwork/s01.webp',
  },
  {
    id: 's02',
    title: 'Neon Monsoon',
    artist: 'The Paper Satellites',
    genre: 'Electronic',
    duration: 188,
    coverArt: '/artwork/s02.webp',
  },
  {
    id: 's03',
    title: 'Blue Hour Taxi',
    artist: 'Kairo Vale',
    genre: 'Synthwave',
    duration: 241,
    coverArt: '/artwork/s03.webp',
  },
  {
    id: 's09',
    title: 'Velvet Transit',
    artist: 'Sora Fields',
    genre: 'Jazz',
    duration: 248,
    coverArt: '/artwork/s09.webp',
  },
  {
    id: 's10',
    title: 'Midnight Postcard',
    artist: 'Luma Coast',
    genre: 'Lo-fi',
    duration: 162,
    coverArt: '/artwork/s10.webp',
  },
]

describe('AURALoom Music Playlist Manager', () => {
  beforeEach(() => {
    cleanup()
    window.localStorage.clear()
    vi.clearAllMocks()
    axios.get.mockResolvedValue({ data: MOCK_SONGS })
  })

  it('loads songs from /songs.json via Axios with loading, coverArt, and retry states', async () => {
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
    expect(screen.getByRole('status', { name: /loading/i })).toBeInTheDocument()

    resolveRetry({ data: MOCK_SONGS })

    expect(await screen.findByText('Afterglow Avenue')).toBeInTheDocument()
    expect(axios.get).toHaveBeenCalledWith('/songs.json')
    expect(screen.getByAltText('Blue Hour Taxi cover art')).toHaveAttribute(
      'src',
      '/artwork/s03.webp',
    )
  })

  it('recovers gracefully when localStorage contains malformed JSON', async () => {
    window.localStorage.setItem(PLAYLISTS_STORAGE_KEY, '{not-valid-json')

    render(<App />)
    expect(await screen.findByText('Afterglow Avenue')).toBeInTheDocument()

    const user = userEvent.setup()
    const sidebar = screen.getByRole('complementary', { name: 'Primary navigation' })
    await user.click(within(sidebar).getByRole('button', { name: 'Playlists' }))
    expect(screen.getByText('No playlists yet')).toBeInTheDocument()
  })

  it('searches by title/artist/genre, combines with genre filter, and resets no-results state', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByText('Afterglow Avenue')

    const sidebar = screen.getByRole('complementary', { name: 'Primary navigation' })
    await user.click(within(sidebar).getByRole('button', { name: 'Catalogue' }))

    const main = screen.getByRole('main')
    const searchInput = within(main).getByLabelText('Search songs')
    await user.type(searchInput, 'Sora Fields')
    expect(within(main).getByText('Velvet Transit')).toBeInTheDocument()
    expect(within(main).queryByText('Neon Monsoon')).not.toBeInTheDocument()

    await user.click(within(main).getByRole('button', { name: 'Electronic' }))
    expect(within(main).getByText('No tracks match your filters')).toBeInTheDocument()

    await user.click(within(main).getByRole('button', { name: 'Reset filters' }))
    expect(within(main).getByText('Neon Monsoon')).toBeInTheDocument()
  })

  it('handles full playlist CRUD, 2x2 collage, duplicate prevention, move up/down, and localStorage persistence', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<App />)
    await screen.findByText('Afterglow Avenue')

    const sidebar = screen.getByRole('complementary', { name: 'Primary navigation' })
    await user.click(within(sidebar).getByRole('button', { name: 'Playlists' }))
    expect(screen.getByText('No playlists yet')).toBeInTheDocument()

    // Create playlist modal + validation
    await user.click(within(sidebar).getByRole('button', { name: 'Create playlist' }))
    const createDialog = screen.getByRole('dialog')

    await user.click(within(createDialog).getByRole('button', { name: 'Create playlist' }))
    expect(within(createDialog).getByRole('alert')).toHaveTextContent('Playlist name is required.')

    await user.type(within(createDialog).getByLabelText('Playlist name'), 'Late Hours')
    await user.click(within(createDialog).getByRole('button', { name: 'Create playlist' }))

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { name: 'Late Hours' })).toBeInTheDocument()

    // Duplicate case-insensitive name blocked
    await user.click(within(sidebar).getByRole('button', { name: 'Create playlist' }))
    const dupDialog = screen.getByRole('dialog')
    await user.type(within(dupDialog).getByLabelText('Playlist name'), 'late hours')
    await user.click(within(dupDialog).getByRole('button', { name: 'Create playlist' }))
    expect(within(dupDialog).getByRole('alert')).toHaveTextContent(
      'A playlist with this name already exists.',
    )
    await user.click(within(dupDialog).getByRole('button', { name: 'Cancel' }))

    // Add two songs via Catalogue chooser and block duplicate
    await user.click(within(sidebar).getByRole('button', { name: 'Catalogue' }))

    await user.click(within(main).getByRole('button', { name: 'Add Afterglow Avenue to playlist' }))
    const addDialog1 = screen.getByRole('dialog')
    await user.click(within(addDialog1).getByRole('button', { name: /Late Hours/i }))
    expect(within(addDialog1).getByRole('button', { name: /Late Hours/i })).toBeDisabled()
    expect(within(addDialog1).getByText('Added')).toBeInTheDocument()
    await user.click(within(addDialog1).getByRole('button', { name: 'Done' }))

    await user.click(within(main).getByRole('button', { name: 'Add Velvet Transit to playlist' }))
    const addDialog2 = screen.getByRole('dialog')
    await user.click(within(addDialog2).getByRole('button', { name: /Late Hours/i }))
    await user.click(within(addDialog2).getByRole('button', { name: 'Done' }))

    // Open Late Hours detail view -> 2x2 collage + stats + reordering + collage fallback on image error
    await user.click(within(sidebar).getByRole('button', { name: /Late Hours/i }))
    const collage = within(main).getByLabelText('Playlist cover collage')
    expect(collage).toBeInTheDocument()
    const collageImgs = collage.querySelectorAll('img')
    expect(collageImgs.length).toBe(2)
    fireEvent.error(collageImgs[0])
    expect(collage.querySelectorAll('img').length).toBe(1)
    expect(within(main).getByText('2 songs · 8 min')).toBeInTheDocument()

    expect(
      within(main).getByRole('button', { name: 'Move Afterglow Avenue up' }),
    ).toBeDisabled()
    expect(
      within(main).getByRole('button', { name: 'Move Velvet Transit down' }),
    ).toBeDisabled()

    await user.click(within(main).getByRole('button', { name: 'Move Velvet Transit up' }))

    // Rename without losing songs
    await user.click(within(main).getByRole('button', { name: 'Rename Late Hours' }))
    const renameDialog = screen.getByRole('dialog')
    const renameInput = within(renameDialog).getByLabelText('Playlist name')
    await user.clear(renameInput)
    await user.type(renameInput, 'Night Tape')
    await user.click(within(renameDialog).getByRole('button', { name: 'Save name' }))
    expect(within(main).getByRole('heading', { name: 'Night Tape' })).toBeInTheDocument()

    const stored = JSON.parse(window.localStorage.getItem(PLAYLISTS_STORAGE_KEY))
    expect(stored[0].name).toBe('Night Tape')
    expect(stored[0].songIds).toEqual(['s09', 's01'])

    // Remount & confirm persistence
    unmount()
    render(<App />)
    await screen.findByText('Afterglow Avenue')

    const remountSidebar = screen.getByRole('complementary', { name: 'Primary navigation' })
    await user.click(within(remountSidebar).getByRole('button', { name: /Night Tape/i }))
    const remountMain = screen.getByRole('main')
    expect(within(remountMain).getByRole('heading', { name: 'Night Tape' })).toBeInTheDocument()
    expect(within(remountMain).getByText('2 songs · 8 min')).toBeInTheDocument()

    // Remove song from playlist; verify still in Catalogue
    await user.click(
      within(remountMain).getByRole('button', { name: 'Remove Velvet Transit from Night Tape' }),
    )
    expect(within(remountMain).getByText('1 song · 4 min')).toBeInTheDocument()

    await user.click(within(remountSidebar).getByRole('button', { name: 'Catalogue' }))
    expect(within(remountMain).getByText('Velvet Transit')).toBeInTheDocument()

    // Delete playlist: Cancel leaves intact, Confirm deletes
    await user.click(within(remountSidebar).getByRole('button', { name: /Night Tape/i }))
    await user.click(within(remountMain).getByRole('button', { name: 'Delete Night Tape' }))
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Cancel' }))
    expect(within(remountMain).getByRole('heading', { name: 'Night Tape' })).toBeInTheDocument()

    await user.click(within(remountMain).getByRole('button', { name: 'Delete Night Tape' }))
    await user.click(
      within(screen.getByRole('dialog')).getByRole('button', { name: 'Delete playlist' }),
    )
    await waitFor(() => {
      expect(
        within(remountMain).queryByRole('heading', { name: 'Night Tape' }),
      ).not.toBeInTheDocument()
    })
  })

  it('navigates from Listen genre index to filtered Catalogue and from empty Playlist back to Catalogue', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByText('Afterglow Avenue')

    await user.click(screen.getByRole('button', { name: 'Jazz' }))
    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { name: 'Catalogue' })).toBeInTheDocument()
    expect(within(main).getByText('Velvet Transit')).toBeInTheDocument()
    expect(within(main).queryByText('Neon Monsoon')).not.toBeInTheDocument()

    const sidebar = screen.getByRole('complementary', { name: 'Primary navigation' })
    await user.click(within(sidebar).getByRole('button', { name: 'Create playlist' }))
    const dialog = screen.getByRole('dialog')
    await user.type(within(dialog).getByLabelText('Playlist name'), 'Quiet Hours')
    await user.click(within(dialog).getByRole('button', { name: 'Create playlist' }))

    await user.click(within(sidebar).getByRole('button', { name: /Quiet Hours/i }))
    expect(within(main).getByText('This playlist is empty')).toBeInTheDocument()
    await user.click(within(main).getByRole('button', { name: 'Explore the catalogue' }))
    expect(within(main).getByRole('heading', { name: 'Catalogue' })).toBeInTheDocument()
  })

  it('handles Now Playing controls and switches queue context without pausing the active track', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByText('Afterglow Avenue')

    // Create playlist with s01 and s09
    const sidebar = screen.getByRole('complementary', { name: 'Primary navigation' })
    await user.click(within(sidebar).getByRole('button', { name: 'Catalogue' }))
    const main = screen.getByRole('main')

    await user.click(within(main).getByRole('button', { name: 'Add Afterglow Avenue to playlist' }))
    let modal = screen.getByRole('dialog')
    await user.type(within(modal).getByLabelText('Create playlist'), 'Focus Tape')
    await user.click(within(modal).getByRole('button', { name: 'Create' }))

    await user.click(within(main).getByRole('button', { name: 'Add Velvet Transit to playlist' }))
    modal = screen.getByRole('dialog')
    await user.click(within(modal).getByRole('button', { name: /Focus Tape/i }))
    await user.click(within(modal).getByRole('button', { name: 'Done' }))

    // Play Afterglow Avenue from playlist
    await user.click(within(sidebar).getByRole('button', { name: /Focus Tape/i }))
    await user.click(within(main).getByRole('button', { name: 'Play Afterglow Avenue' }))

    const playerBar = screen.getByRole('contentinfo', { name: 'Now Playing' })
    expect(within(playerBar).getByText('Afterglow Avenue')).toBeInTheDocument()
    expect(within(playerBar).getByText('Focus Tape')).toBeInTheDocument()
    expect(within(playerBar).getByText('Preview mode')).toBeInTheDocument()
    expect(within(playerBar).getByRole('button', { name: 'Pause' })).toBeInTheDocument()

    // Next track in playlist queue -> Velvet Transit
    await user.click(within(playerBar).getByRole('button', { name: 'Next track' }))
    expect(within(playerBar).getByText('Velvet Transit')).toBeInTheDocument()

    await user.click(within(playerBar).getByRole('button', { name: 'Previous track' }))
    expect(within(playerBar).getByText('Afterglow Avenue')).toBeInTheDocument()

    // Switch to Catalogue and click Play on the SAME song (Afterglow Avenue):
    // must switch queueSource to Catalogue WITHOUT pausing playback!
    await user.click(within(sidebar).getByRole('button', { name: 'Catalogue' }))
    await user.click(within(main).getByRole('button', { name: 'Play Afterglow Avenue' }))

    expect(within(playerBar).getByText('Catalogue')).toBeInTheDocument()
    expect(within(playerBar).getByRole('button', { name: 'Pause' })).toBeInTheDocument()

    // Clicking the same song again in the SAME context (Catalogue) pauses it
    await user.click(within(main).getByRole('button', { name: 'Pause Afterglow Avenue' }))
    expect(within(playerBar).getByRole('button', { name: 'Play' })).toBeInTheDocument()
  })

  it('keeps Listen featured action context-aware and enforces 50-character input maxLength', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByText('Blue Hour Taxi')

    // Verify modal maxLength matches 50-char validation rule
    const sidebar = screen.getByRole('complementary', { name: 'Primary navigation' })
    await user.click(within(sidebar).getByRole('button', { name: 'Create playlist' }))
    const createDialog = screen.getByRole('dialog')
    const nameInput = within(createDialog).getByLabelText('Playlist name')
    expect(nameInput).toHaveAttribute('maxLength', '50')
    await user.click(within(createDialog).getByRole('button', { name: 'Cancel' }))

    // Add featured song (Blue Hour Taxi) to a new playlist and play it from that playlist
    const main = screen.getByRole('main')
    await user.click(within(main).getByRole('button', { name: 'Add Blue Hour Taxi to playlist' }))
    const addDialog = screen.getByRole('dialog')
    await user.type(within(addDialog).getByLabelText('Create playlist'), 'Night Drive')
    await user.click(within(addDialog).getByRole('button', { name: 'Create' }))

    await user.click(within(sidebar).getByRole('button', { name: /Night Drive/i }))
    await user.click(within(main).getByRole('button', { name: 'Play Blue Hour Taxi' }))

    // Switch back to Listen: featured button must read "Listen now" (not "Pause featured")
    // because playback is currently in the "Night Drive" queue, not "Catalogue"
    await user.click(within(sidebar).getByRole('button', { name: 'Listen' }))
    const listenBtn = within(main).getByRole('button', { name: 'Listen now' })
    expect(listenBtn).toBeInTheDocument()

    // Clicking "Listen now" switches queueSource to Catalogue without pausing
    await user.click(listenBtn)
    const playerBar = screen.getByRole('contentinfo', { name: 'Now Playing' })
    expect(within(playerBar).getByText('Catalogue')).toBeInTheDocument()
    expect(within(main).getByRole('button', { name: 'Pause featured' })).toBeInTheDocument()
  })
})
