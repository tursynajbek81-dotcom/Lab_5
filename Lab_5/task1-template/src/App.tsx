import UserCard from './UserCard'
import SkillList from './SkillList'
import {type  User, type Skill } from './types'

const user: User = {
  name: 'Aibek',
  email: 'aibek@mail.com',
  age: 21
}

const skills: Skill[] = [
  { id: 1, name: 'React', level: 'Expert' },
  { id: 2, name: 'TypeScript', level: 'Intermediate' },
  { id: 3, name: 'CSS', level: 'Beginner' }
]

function App() {
  return (
    <>
      <UserCard user={user}>
        <p>Status: Active Developer</p>
      </UserCard>

      <SkillList skills={skills} />
    </>
  )
}

export default App
