import type { KnownForTitle } from '../api/people'

interface KnownForProps {
    entry: KnownForTitle
}

export default function KnownFor(props: KnownForProps) {

    const entry = props.entry
 //Note we are checking the media_type, that called type narrowing. Remember it!
    const title = entry.media_type === 'movie'
        ? entry.title
        : entry.name

    const releaseDate = entry.media_type === 'movie'
        ? entry.release_date
        : entry.first_air_date

    return (
        <div>
            <h3>{title}</h3>
            <p>{releaseDate}</p>
            <p>{entry.overview}</p>
        </div>
    )
}