import { useEffect, useRef, useState } from 'react'
import { searchPeople, type PersonSearchResult } from './api/people'
import Person from './components/Person'


const QUERY = 'Kubrick'//Lav til et input felt


export default function App() {

  const search = useRef<ReturnType<typeof searchPeople> | null>(null)

  const [people, setPeople] = useState<PersonSearchResult[]>([])

  const [index, setIndex] = useState<number>(0)

  useEffect(() => {
    const request = (search.current ??= searchPeople(QUERY))

    request.then(
        ({ results }) => setPeople(results),
        (error) => console.error(error),
    )
  }, [])

  return (
      <div>
        {people.length > 0 && (
            <div>
              <Person person={people[index]} />

              <button
                  disabled={index === 0}
                  onClick={() => setIndex(index - 1)}
              >
                Previous
              </button>

              <button
                  disabled={index >= people.length - 1}
                  onClick={() => setIndex(index + 1)}
              >
                Next
              </button>
            </div>
        )}
      </div>
  )
}
