import { useQueryClient } from '@tanstack/react-query'
import { FaClock, FaUser } from 'react-icons/fa'
import { fetchGithubUser } from '../api/github'
import { MdDelete } from 'react-icons/md'

type RecentSearchesProps = {
  users: string[]
  onSelect: (username: string) => void
  onDelete: (username: string) => void
}

const RecentSearches = ({ users, onSelect, onDelete }: RecentSearchesProps) => {
  const queryClient = useQueryClient()
  return (
    <div className='recent-searches'>
      <div className='recent-header'>
        <FaClock />
        <h3>Recent Searches</h3>
      </div>
      <ul>
        {users.map(user => (
          <li key={user}>
            <button
              onClick={() => onSelect(user)}
              onMouseEnter={() => {
                queryClient.prefetchQuery({
                  queryKey: ['users', user],
                  queryFn: () => fetchGithubUser(user)
                })
              }}
            >
              <FaUser />
              {user}
              <MdDelete
                style={{
                  color: 'red',
                  fontSize: 'x-large',
                  marginLeft: 'auto'
                }}
                onClick={e => {
                  e.stopPropagation()
                  onDelete(user as string)
                }}
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default RecentSearches
