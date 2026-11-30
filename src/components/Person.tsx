import type { PersonSearchResult } from '../api/people'
import KnownFor from './KnownFor'
import ImagesFor from './ImagesFor'

interface PersonProps {
    person: PersonSearchResult
}

export default function Person(props: PersonProps) {
    return (
        <div>
            <h2>{props.person.name}</h2>
            <p>{props.person.known_for_department}</p>


            <ImagesFor
                key={props.person.id}
                id={props.person.id}
            />

            <h2>Known for</h2>

            {props.person.known_for.map((entry) => (
                <KnownFor key={entry.id} entry={entry}/>
            ))}

        </div>
    )
}
