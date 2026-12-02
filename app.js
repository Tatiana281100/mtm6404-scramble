/**********************************************
 * STARTER CODE
 **********************************************/

/**
 * shuffle()
 * Shuffle the contents of an array
 *   depending the datatype of the source
 * Makes a copy. Does NOT shuffle the original.
 * Based on Steve Griffith's array shuffle prototype
 * @Parameters: Array or string
 * @Return: Scrambled Array or string, based on the provided parameter
 */
function shuffle (src) {
  const copy = [...src]

  const length = copy.length
  for (let i = 0; i < length; i++) {
    const x = copy[i]
    const y = Math.floor(Math.random() * length)
    const z = copy[y]
    copy[i] = z
    copy[y] = x
  }

  if (typeof src === 'string') {
    return copy.join('')
  }

  return copy
}

/**********************************************
 * YOUR CODE BELOW
 **********************************************/

// Difficulty settings and word lists

const levels = [
    {
        id: 'easy',
        name: 'Easy',
        subtitle: 'Sweet Beginnings',
        symbol: '♡',
        description: 'Small words, big energy. A sweet little warm-up.',
        words: [
            'box', 'cat', 'sun', 'dog', 'book',
            'milk', 'cake', 'fish', 'bird', 'star',
            'apple', 'chair', 'house', 'plant', 'water'
        ]
    },
    {
        id: 'medium',
        name: 'Medium',
        subtitle: 'Pretty Mischief',
        symbol: '✿',
        description: 'A little longer, a little trickier, a lot more fun.',
        words: [
            'garden', 'camera', 'pencil', 'coffee', 'window',
            'rocket', 'flower', 'planet', 'puzzle', 'mirror',
            'rainbow', 'diamond', 'library', 'fashion', 'butterfly'
        ]
    },
    {
        id: 'hard',
        name: 'Hard',
        subtitle: 'Beautiful Trouble',
        symbol: '✦',
        description: 'Longer words for a brain that loves a challenge.',
        words: [
            'architecture', 'mysterious', 'imagination',
            'adventure', 'photography', 'creativity',
            'laboratory', 'celebration', 'technology',
            'dictionary', 'conversation', 'extraordinary',
            'constellation', 'determination', 'masterpiece'
        ]
    },
    {
        id: 'expert',
        name: 'Expert',
        subtitle: 'Absolute Chaos',
        symbol: '☾',
        description: 'The final boss. Enter if you dare.',
        words: [
            'incomprehensible', 'metamorphosis',
            'serendipity', 'idiosyncrasy',
            'juxtaposition', 'labyrinthine',
            'quintessential', 'circumlocution',
            'onomatopoeia', 'photosynthesis',
            'discombobulated', 'uncharacteristically',
            'electromagnetic', 'indistinguishable',
            'misinterpretation'
        ]
    }
]

const maxStrikes = 3
const maxPasses = 2
const storageKey = 'scramblePinkChaos'

// Scramble a word using the provided function

function scrambleWord (word) {
    let scrambled = shuffle(word)

    while (scrambled === word) {
        scrambled = shuffle(word)
    }

    return scrambled
}

// Create a new game

function createGame (level) {
    const words = shuffle(level.words)

    return {
        level: level.id,
        words: words,
        scrambled: scrambleWord(words[0]),
        points: 0,
        strikes: 0,
        passes: maxPasses,
        feedback: '',
        feedbackType: ''
    }
}

// Check if the game is finished

function isFinished (game) {
    return game.words.length === 0 || game.strikes >= maxStrikes
}

// Remove the current word and display the next one

function nextWord (game) {
    const remaining = game.words.filter(
        word => word !== game.words[0]
    )

    return {
        ...game,
        words: remaining,
        scrambled: remaining.length > 0
            ? scrambleWord(remaining[0])
            : ''
    }
}

// Header and navigation

function Header (props) {
    return (
        <header className="site-header">

            <button
                className="brand"
                onClick={props.onHome}
            >
                S<span>✦</span> SCRAMBLE
            </button>

            <nav aria-label="Main navigation">

                <button
                    className={
                        props.screen === 'home'
                            ? 'nav-button active'
                            : 'nav-button'
                    }
                    onClick={props.onHome}
                >
                    Home
                </button>

                <button
                    className={
                        props.screen !== 'home'
                            ? 'nav-button active'
                            : 'nav-button'
                    }
                    onClick={props.onLevels}
                >
                    Levels
                </button>

            </nav>

        </header>
    )
}

// Home page

function Home (props) {
    return (
        <main className="home-page">

            <section className="hero">

                <span
                    className="decoration hero-star"
                    aria-hidden="true"
                >
                    ✦
                </span>

                <span
                    className="decoration hero-flower"
                    aria-hidden="true"
                >
                    ✿
                </span>

                <span
                    className="decoration hero-heart"
                    aria-hidden="true"
                >
                    ♡
                </span>

                <span
                    className="decoration hero-moon"
                    aria-hidden="true"
                >
                    ☾
                </span>

                <p className="eyebrow">
                    THE ULTIMATE WORD GAME
                </p>

                <h1>SCRAMBLE<span>!</span></h1>

                <p className="edition">
                    PINK CHAOS EDITION
                </p>

                <p className="intro">
                    Mixed-up letters. A little chaos.
                    A whole lot of pink. Put your
                    vocabulary to the test and turn
                    the mess into words.
                </p>

                <button
                    className="primary-button"
                    onClick={props.onLevels}
                >
                    Choose your difficulty ✦
                </button>

                {props.canResume && (
                    <button
                        className="secondary-button resume-button"
                        onClick={props.onResume}
                    >
                        Resume last game
                    </button>
                )}

            </section>

            <section className="rules-section">

                <p className="eyebrow">
                    THE RULES OF CHAOS
                </p>

                <h2 className="section-title">
                    How to play
                </h2>

                <div className="rules-grid">

                    <article className="rule-card">

                        <span aria-hidden="true">01 ♡</span>

                        <h3>Unscramble</h3>

                        <p>
                            Rearrange the letters and type
                            the original English word.
                            Press Enter or Guess to submit.
                        </p>

                    </article>

                    <article className="rule-card">

                        <span aria-hidden="true">02 ✿</span>

                        <h3>Score points</h3>

                        <p>
                            Every correct guess earns one
                            point. A wrong guess earns a
                            strike. Three strikes end the
                            game.
                        </p>

                    </article>

                    <article className="rule-card">

                        <span aria-hidden="true">03 ✦</span>

                        <h3>Keep going</h3>

                        <p>
                            You have two passes to skip
                            tricky words. Your progress is
                            saved automatically in this
                            browser.
                        </p>

                    </article>

                </div>

            </section>

            <section className="ready-panel">

                <span
                    className="decoration"
                    aria-hidden="true"
                >
                    ✧
                </span>

                <p className="eyebrow">
                    4 LEVELS · 60 WORDS
                </p>

                <h2>
                    Ready to cause some chaos?
                </h2>

                <button
                    className="primary-button"
                    onClick={props.onLevels}
                >
                    Let's play!
                </button>

            </section>

        </main>
    )
}

// Difficulty card component

function LevelCard (props) {
    const level = props.level
    const saved = props.game

    let buttonText = 'Start game'
    let status = '15 words · 3 strikes · 2 passes'

    if (saved) {

        status = saved.points + ' points · '
            + saved.words.length + ' words left'

        if (isFinished(saved)) {

            buttonText = 'Play again'
            status = 'Last score: ' + saved.points + ' / 15'

        } else {

            buttonText = 'Resume game'

        }
    }

    return (
        <article className={'level-card ' + level.id}>

            <span
                className="level-symbol"
                aria-hidden="true"
            >
                {level.symbol}
            </span>

            <p className="eyebrow">
                15 WORDS / {level.name.toUpperCase()}
            </p>

            <h2>{level.name}</h2>

            <h3>{level.subtitle}</h3>

            <p>{level.description}</p>

            <p className="level-status">
                {status}
            </p>

            <button
                className="level-button"
                onClick={() => props.onStart(level)}
            >
                {buttonText} ↗
            </button>

        </article>
    )
}

// Levels page

function Levels (props) {
    return (
        <main className="levels-page">

            <div className="page-heading">

                <p className="eyebrow">
                    PICK YOUR POISON ✦
                </p>

                <h1 className="section-title">
                    Choose your level
                </h1>

                <p>
                    Four ways to play.
                    Each level saves its own progress.
                </p>

            </div>

            <div className="levels-grid">

                {levels.map(level => (

                    <LevelCard
                        key={level.id}
                        level={level}
                        game={props.games.find(
                            game => game.level === level.id
                        )}
                        onStart={props.onStart}
                    />

                ))}

            </div>

        </main>
    )
}

// Score component

function Score (props) {
    return (
        <div className="score-card">

            <p>{props.label}</p>

            <h2>{props.value}</h2>

        </div>
    )
}

// Game page

function Game (props) {

    const game = props.game
    const level = props.level
    const total = level.words.length
    const completed = total - game.words.length
    const finished = isFinished(game)

    return (
        <main className={'game-page ' + level.id}>

            <button
                className="back-button"
                onClick={props.onLevels}
            >
                ← Back to levels
            </button>

            <div className="page-heading">

                <p className="eyebrow">
                    {level.name.toUpperCase()} MODE
                    {' '}{level.symbol}
                </p>

                <h1 className="section-title">
                    {level.subtitle}
                </h1>

            </div>

            <div className="score-grid">

                <Score
                    label="Points"
                    value={game.points}
                />

                <Score
                    label="Strikes"
                    value={game.strikes + ' / ' + maxStrikes}
                />

                <Score
                    label="Passes left"
                    value={game.passes}
                />

            </div>

            <div className="progress-section">

                <p>
                    {completed} of {total} words
                    completed or passed
                </p>

                <div className="progress-track">

                    <div
                        className="progress-fill"
                        style={{
                            width: (completed / total * 100) + '%'
                        }}
                    >
                    </div>

                </div>

            </div>

            {finished ? (

                <section className="game-panel results-panel">

                    <span
                        className="result-symbol"
                        aria-hidden="true"
                    >
                        {game.strikes >= maxStrikes ? '☾' : '✦'}
                    </span>

                    <h2>
                        {game.strikes >= maxStrikes
                            ? 'Game over!'
                            : 'You made it!'}
                    </h2>

                    <p>
                        {game.strikes >= maxStrikes
                            ? 'You reached the strike limit. Give it another try!'
                            : 'You reached the end of the word list. Chaos conquered!'}
                    </p>

                    <p className="final-score">
                        {game.points} / {total}
                    </p>

                    <p>Final score</p>

                    <p
                        className={'feedback ' + game.feedbackType}
                        role="status"
                    >
                        {game.feedback}
                    </p>

                    <div className="game-actions">

                        <button
                            className="primary-button"
                            onClick={props.onRestart}
                        >
                            Play again
                        </button>

                        <button
                            className="secondary-button"
                            onClick={props.onLevels}
                        >
                            Choose another level
                        </button>

                    </div>

                </section>

            ) : (

                <section className="game-panel">

                    <p className="eyebrow">
                        WORD {completed + 1} / {total}
                    </p>

                    <h2>Unscramble this!</h2>

                    <div
                        className="letter-row"
                        aria-label={'Scrambled word: ' + game.scrambled}
                    >

                        {game.scrambled.split('').map(
                            (letter, index) => (

                                <span
                                    className="letter"
                                    key={index}
                                >
                                    {letter.toUpperCase()}
                                </span>

                            )
                        )}

                    </div>

                    <p className="word-length">
                        {game.scrambled.length} letters
                    </p>

                    <form onSubmit={props.onGuess}>

                        <label htmlFor="guess">
                            Your guess
                        </label>

                        <input
                            id="guess"
                            type="text"
                            value={props.guess}
                            onChange={props.onInput}
                            placeholder="Type your answer..."
                            autoComplete="off"
                            required
                        />

                        <div className="game-actions">

                            <button
                                type="submit"
                                className="primary-button"
                            >
                                Guess ✦
                            </button>

                            <button
                                type="button"
                                className="secondary-button"
                                disabled={game.passes === 0}
                                onClick={props.onPass}
                            >
                                Pass ({game.passes})
                            </button>

                        </div>

                    </form>

                    <p
                        className={'feedback ' + game.feedbackType}
                        role="status"
                    >
                        {game.feedback}
                    </p>

                </section>

            )}

            <p className="save-note">
                ♡ Progress saved automatically in this browser.
            </p>

        </main>
    )
}

// Main application

function App () {

    // Load saved progress

    const [data, setData] = React.useState(() => {

        const saved = localStorage.getItem(storageKey)

        if (saved) {
            return JSON.parse(saved)
        }

        return {
            screen: 'home',
            activeLevel: '',
            games: []
        }

    })

    const [guess, setGuess] = React.useState('')

    // Save progress whenever the game changes

    React.useEffect(() => {

        localStorage.setItem(
            storageKey,
            JSON.stringify(data)
        )

    }, [data])

    const game = data.games.find(
        item => item.level === data.activeLevel
    )

    const level = levels.find(
        item => item.id === data.activeLevel
    )

    // Navigation

    function goHome () {

        setGuess('')

        setData({
            ...data,
            screen: 'home'
        })

    }

    function goLevels () {

        setGuess('')

        setData({
            ...data,
            screen: 'levels'
        })

    }

    function resumeGame () {

        setGuess('')

        setData({
            ...data,
            screen: 'game'
        })

    }

    // Start or resume a difficulty level

    function startLevel (selectedLevel) {

        const saved = data.games.find(
            item => item.level === selectedLevel.id
        )

        let games = data.games

        if (!saved) {

            games = [
                ...games,
                createGame(selectedLevel)
            ]

        } else if (isFinished(saved)) {

            games = games.map(item =>
                item.level === selectedLevel.id
                    ? createGame(selectedLevel)
                    : item
            )

        }

        setGuess('')

        setData({
            ...data,
            screen: 'game',
            activeLevel: selectedLevel.id,
            games: games
        })

    }

    // Update the current game

    function updateGame (updated) {

        setData({
            ...data,
            games: data.games.map(item =>
                item.level === updated.level
                    ? updated
                    : item
            )
        })

    }

    // Handle input changes

    function inputHandler (e) {

        setGuess(e.target.value)

    }

    // Check the player's answer

    function guessHandler (e) {

        e.preventDefault()

        if (isFinished(game) || guess.trim() === '') {

            setGuess('')
            return

        }

        const answer = game.words[0]

        if (guess.trim().toLowerCase() === answer) {

            updateGame({
                ...nextWord(game),
                points: game.points + 1,
                feedback: 'Correct! '
                    + answer.toUpperCase()
                    + ' — one point earned.',
                feedbackType: 'correct'
            })

        } else {

            updateGame({
                ...game,
                strikes: game.strikes + 1,
                feedback: 'Incorrect! One strike. '
                    + (game.strikes + 1 >= maxStrikes
                        ? 'The answer was '
                            + answer.toUpperCase() + '.'
                        : 'Try the same word again.'),
                feedbackType: 'incorrect'
            })

        }

        setGuess('')

    }

    // Pass the current word

    function passHandler () {

        if (game.passes === 0 || isFinished(game)) {
            return
        }

        updateGame({
            ...nextWord(game),
            passes: game.passes - 1,
            feedback: 'Passed! The word was '
                + game.words[0].toUpperCase() + '.',
            feedbackType: 'passed'
        })

        setGuess('')

    }

    // Restart the current difficulty

    function restartGame () {

        updateGame(createGame(level))

        setGuess('')

    }

    // Display the selected page

    return (
        <div className="site">

            <Header
                screen={data.screen}
                onHome={goHome}
                onLevels={goLevels}
            />

            {data.screen === 'home' && (

                <Home
                    onLevels={goLevels}
                    canResume={game && !isFinished(game)}
                    onResume={resumeGame}
                />

            )}

            {data.screen === 'levels' && (

                <Levels
                    games={data.games}
                    onStart={startLevel}
                />

            )}

            {data.screen === 'game' && game && level && (

                <Game
                    game={game}
                    level={level}
                    guess={guess}
                    onInput={inputHandler}
                    onGuess={guessHandler}
                    onPass={passHandler}
                    onRestart={restartGame}
                    onLevels={goLevels}
                />

            )}

            <footer className="site-footer">

                <span aria-hidden="true">
                    ✦ ♡ ✦
                </span>

                <p>
                    SCRAMBLE / PINK CHAOS EDITION
                </p>

                <p>
                    MTM6404 · Web Applications
                </p>

            </footer>

        </div>
    )
}

// Render the application

const root = ReactDOM.createRoot(
    document.getElementById('root')
)

root.render(<App />)