import { useEffect, useState } from 'react'
import {
  fetchPersonImages,
  searchPeople,
  type KnownForTitle,
  type PersonSearchResult,
} from './api/people'

import './App.css'

const QUERY = 'spielberg'

function KnownFor({ entry }: { entry: KnownForTitle }) {
  const title = entry.media_type === 'movie' ? entry.title : entry.name
  const date = entry.media_type === 'movie' ? entry.release_date : entry.first_air_date

  return (
    <li>
      <strong>{title}</strong>
      {date && <> (<time dateTime={date}>{date}</time>)</>}
      <p>{entry.overview}</p>
    </li>
  )
}

function ImagesFor({ id, name }: { id: number; name: string }) {
  const [paths, setPaths] = useState<string[]>([])
  const [error, setError] = useState(false)

  useEffect(() => {
    let ignore = false
    fetchPersonImages(id).then(
      ({ profiles }) => {
        if (!ignore) setPaths(profiles.map(({ file_path }) => file_path))
      },
      () => {
        if (!ignore) setError(true)
      },
    )
    return () => {
      ignore = true
    }
  }, [id])

  if (error) return <p>Profilbillederne kunne ikke hentes.</p>

  return (
    <div className="profile-images">
      {paths.map((path) => (
        <img key={path} src={`https://image.tmdb.org/t/p/w185${path}`} alt={name} loading="lazy" />
      ))}
    </div>
  )
}

function Person({ person }: { person: PersonSearchResult }) {
  return (
    <article className="person-card">
      <h2>{person.name}</h2>
      <p>{person.known_for_department}</p>
      {person.known_for.length > 0 && (
        <>
          <h3>Kendt for</h3>
          <ul className="known-for">
            {person.known_for.map((entry) => (
              <KnownFor key={`${entry.media_type}-${entry.id}`} entry={entry} />
            ))}
          </ul>
        </>
      )}
      <ImagesFor key={person.id} id={person.id} name={person.name} />
    </article>
  )
}

export default function App() {
  const [results, setResults] = useState<PersonSearchResult[] | null>(null)
  const [index, setIndex] = useState(0)
  const [error, setError] = useState(false)

  useEffect(() => {
    let ignore = false
    searchPeople(QUERY).then(
      ({ results }) => {
        if (!ignore) setResults(results)
      },
      () => {
        if (!ignore) setError(true)
      },
    )
    return () => {
      ignore = true
    }
  }, [])

  const person = results?.[index]

  return (
    <main className="person-browser" lang="da">
      <h1>Personer</h1>
      {error && <p role="status">Personerne kunne ikke hentes.</p>}
      {!error && results === null && <p role="status">Henter personer …</p>}
      {results?.length === 0 && <p role="status">Ingen personer fundet.</p>}
      {person && results && (
        <>
          <nav className="person-navigation" aria-label="Vælg person">
            <button type="button" disabled={index === 0} onClick={() => setIndex(index - 1)}>
              Forrige
            </button>
            <span>{index + 1} af {results.length}</span>
            <button
              type="button"
              disabled={index === results.length - 1}
              onClick={() => setIndex(index + 1)}
            >
              Næste
            </button>
          </nav>
          <Person person={person} />
        </>
      )}
    </main>
  )
}
