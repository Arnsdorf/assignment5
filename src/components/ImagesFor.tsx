import { fetchPersonImages } from '../api/people'
import { useEffect, useState } from 'react'

interface ImagesForProps {
    id: number
}

export default function ImagesFor(props: ImagesForProps) {

    const [images, setImages] = useState<string[]>([])

    useEffect(() => {
        let ignore = false

        fetchPersonImages(props.id).then(
            ({ profiles }) => {
                if (!ignore) {
                    setImages(profiles.map(profile => profile.file_path))
                }
            },
            (error) => console.error(error)
        )

        return () => {
            ignore = true
        }
    }, [props.id])

    return (
        <div>
            {images.map((image) => (
                <img
                    key={image}
                    src={`https://image.tmdb.org/t/p/w185${image}`}
                    alt="Person profile"
                />
            ))}
        </div>
    )
}