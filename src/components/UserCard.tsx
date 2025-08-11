import { FaGithubAlt } from 'react-icons/fa'
// import { FaGithubAlt, FaUserMinus, FaUserPlus } from 'react-icons/fa'
import type { GitHubUser } from '../types'
// import { useMutation, useQuery } from '@tanstack/react-query'
// import {
// checkIfFollowingUser,
// followGithubUser,
// unFollowGithubUser
// } from '../api/github'
// import { toast } from 'sonner'

const UserCard = ({ user }: { user: GitHubUser }) => {
  // Query to check if user is following
  const { avatar_url, name, login, bio, html_url } = user
  // const { data: isFollowing, refetch } = useQuery({
  //   queryKey: ['follow-status', user.login],
  //   queryFn: () => checkIfFollowingUser(user.login),
  //   enabled: !!user.login
  // })

  // Mutation to follow the user
  // const followMutation = useMutation({
  //   mutationFn: () => followGithubUser(user.login),
  //   onSuccess: () => {
  //     toast.success(`You are now following ${user.login}`)
  //     refetch()
  //   },
  //   onError: err => {
  //     toast.error(err.message)
  //   }
  // })

  // Mutation to unfollow the user
  // const unFollowMutation = useMutation({
  //   mutationFn: () => unFollowGithubUser(user.login),
  //   onSuccess: () => {
  //     toast.success(`You are no longer following ${user.login}`)
  //     refetch()
  //   },
  //   onError: err => {
  //     toast.error(err.message)
  //   }
  // })

  // const handleFollow = () => {
  //   if (isFollowing) {
  //     unFollowMutation.mutate()
  //   } else {
  //     followMutation.mutate()
  //   }
  // }

  return (
    <div className='user-card'>
      <img src={avatar_url} alt={name} className='avatar' />
      <h2>{name || login}</h2>
      <p className='bio'>{bio}</p>
      <div className='user-card-buttons'>
        {/* <button
          disabled={followMutation.isPending || unFollowMutation.isPending}
          onClick={handleFollow}
          className={`follow-btn ${isFollowing ? 'following' : ''}`}
        >
          {isFollowing ? (
            <>
              <FaUserMinus className='follow-icon' /> Following
            </>
          ) : (
            <>
              <FaUserPlus className='follow-icon' /> Follow User
            </>
          )}
        </button> */}

        <a
          href={html_url}
          target='_blank'
          rel='noopener noreferrer'
          className='profile-btn'
        >
          <FaGithubAlt />
          View Github Profile
        </a>
      </div>
    </div>
  )
}

export default UserCard
