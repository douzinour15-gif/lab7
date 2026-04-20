import { useState, useEffect } from 'react'

// ===== LAB 7: CONTROLLED COMPONENTS, LOCAL STORAGE & USEFFECT =====
// ===== WARM-UP ANSWERS =====
// Q1: What is the difference between controlled and uncontrolled inputs?
// A: Controlled inputs get their value from React state. Uncontrolled inputs manage their own internal DOM state.

// Q2: What happens to your data when you refresh the page?
// A: All React state resets to initial values and data is lost.

// Q3: How can applications remember user input?
// A: Using localStorage, sessionStorage, or backend databases.

// ===== STEP 1 QUESTIONS =====
// Q1: What makes an input "controlled"?
// A: The input's value is controlled by React state via the value prop and onChange handler.

// Q2: Where does the value come from now?
// A: The value comes from searchTerm state in the App component, passed as a prop to Search.

// ===== STEP 2 QUESTIONS =====
// Q1: Why is destructuring cleaner?
// A: It avoids repeating props. everywhere and makes code more readable.

// Q2: Does it change functionality?
// A: No, it's just syntactic sugar for accessing object properties.

// ===== STEP 3 & 4 QUESTIONS =====
// Q1: What type does localStorage store?
// A: Strings only. Objects must be stringified with JSON.stringify().

// Q2: When should we save the value?
// A: Whenever searchTerm changes, using useEffect.

// Q3: What happens if nothing is stored yet?
// A: We provide a fallback value (empty string '').

// ===== STEP 5 QUESTIONS =====
// Q1: When should this effect run?
// A: Every time searchTerm changes.

// Q2: What is a dependency array?
// A: It tells React when to re-run the effect. Empty [] = run once. [searchTerm] = run when searchTerm changes.

// ===== STEP 6 REFLECTION =====
// Q1: What triggered the storage update?
// A: The useEffect hook runs whenever searchTerm changes and saves the new value to localStorage.

// ===== STEP 7 REFLECTION =====
// Q1: What is a controlled component?
// A: A component where React controls the form element's value via state.

// Q2: What is a side effect in React?
// A: Operations that interact with the outside world like localStorage, API calls, or DOM manipulation.

// Q3: Why do we use useEffect instead of calling code directly?
// A: useEffect runs after rendering, preventing conflicts and infinite loops.

const Item = ({ story }) => {
  return (
    <div>
      <h3>
        <a href={story.url} target="_blank" rel="noopener noreferrer">
          {story.title}
        </a>
      </h3>
      <p>
        By: {story.author} | Points: {story.points} | Comments: {story.num_comments}
      </p>
    </div>
  )
}

const List = ({ stories }) => {
  return (
    <div>
      {stories.map((story) => (
        <Item key={story.objectID} story={story} />
      ))}
    </div>
  )
}

const Search = ({ searchTerm, onSearch }) => {
  return (
    <div>
      <label htmlFor="searchInput">Search stories: </label>
      <input 
        type="text" 
        id="searchInput" 
        placeholder="Type to search..." 
        value={searchTerm}
        onChange={onSearch}
      />
    </div>
  )
}

const Header = () => {
  return (
    <header>
      <h1>📰 Hacker News Reader</h1>
      <p>Top stories from the developer community</p>
    </header>
  )
}

const App = () => {
  // Initialize state from localStorage or empty string
  const [searchTerm, setSearchTerm] = useState(() => {
    const saved = localStorage.getItem('search')
    return saved || ''
  })
  
  const handleSearch = (event) => {
    setSearchTerm(event.target.value)
  }
  
  // Save to localStorage whenever searchTerm changes
  useEffect(() => {
    localStorage.setItem('search', searchTerm)
  }, [searchTerm])
  
  const stories = [
    {
      objectID: "1",
      title: "React 19 Released with New Features",
      url: "https://react.dev/blog/2024/12/05/react-19",
      author: "react_team",
      points: 342,
      num_comments: 89
    },
    {
      objectID: "2",
      title: "TypeScript 5.5 Improves Developer Experience",
      url: "https://devblogs.microsoft.com/typescript/announcing-typescript-5-5",
      author: "typescript_team",
      points: 267,
      num_comments: 45
    },
    {
      objectID: "3",
      title: "Vite 6.0 Makes Development Faster",
      url: "https://vitejs.dev/blog/announcing-vite6",
      author: "vite_team",
      points: 189,
      num_comments: 32
    }
  ]

  const filteredStories = stories.filter((story) => {
    return story.title.toLowerCase().includes(searchTerm.toLowerCase())
  })

  return (
    <div>
      <Header />
      <Search searchTerm={searchTerm} onSearch={handleSearch} />
      <List stories={filteredStories} />
    </div>
  )
}

export default App