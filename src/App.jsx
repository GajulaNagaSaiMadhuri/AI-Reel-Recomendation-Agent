import { useState, useRef, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ReelInteractions from './components/ReelInteractions'
import LoadingAnalysis from './components/LoadingAnalysis'
import AnalysisSection from './components/AnalysisSection'
import RecommendationCard from './components/RecommendationCard'
import InsightsSection from './components/InsightsSection'
import InterestProfile from './components/InterestProfile'
import Footer from './components/Footer'
import {
  reels,
  insights,
  interestProfile,
} from './data/mockData'
import './App.css'

export default function App() {
  const [analysisState, setAnalysisState] = useState('idle')
  const [aiResult, setAiResult] = useState(null)
  const [error, setError] = useState('')

  const analysisPanelRef = useRef(null)

  useEffect(() => {
    if (analysisState === 'loading' || analysisState === 'complete') {
      analysisPanelRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }
  }, [analysisState])

  const handleAnalyze = async () => {
    if (analysisState === 'loading') return

    setAnalysisState('loading')
    setError('')
    setAiResult(null)

    try {
      const response = await fetch('http://localhost:5000/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          reels: reels,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.error || 'Failed to analyze Reel interactions'
        )
      }

      setAiResult(data)
      setAnalysisState('complete')
    } catch (err) {
      console.error('Analysis error:', err)

      setError(
        'Unable to analyze your Reel interactions right now. Please make sure the AI backend is running and try again.'
      )

      setAnalysisState('idle')
    }
  }

  const handleReset = () => {
    setAnalysisState('idle')
    setAiResult(null)
    setError('')
  }

  const isComplete = analysisState === 'complete'
  const isLoading = analysisState === 'loading'
  const showAnalysisPanel =
    analysisState !== 'idle' || error !== ''

  /*
   * Convert the Gemini response into the format expected
   * by the existing UI components.
   */
  const analysisForUI = aiResult
    ? {
        interestDetected: aiResult.interestDetected,
        secondaryInterests: aiResult.secondaryInterests || [],
        confidence: aiResult.confidence,
        why: aiResult.why,
      }
    : null

  const recommendationForUI = aiResult
    ? {
        currentReel: aiResult.currentReel,
        interestDetected: aiResult.interestDetected,
        why: aiResult.why,
        recommendedTechReel: aiResult.recommendedTechReel,
        category: aiResult.category,
        whyThisRecommendation: aiResult.whyThisRecommendation,
        difficulty: aiResult.difficulty,
        confidence: aiResult.confidence,
      }
    : null

  return (
    <div className="app">
      <Header />

      <main className="main">

        <Hero
          onAnalyze={handleAnalyze}
          analysisState={analysisState}
        />

        <ReelInteractions reels={reels} />

        {showAnalysisPanel && (
          <section
            ref={analysisPanelRef}
            className="section analysis-panel analysis-panel--visible"
          >
            <div className="section__header">
              <div>
                <h2 className="section__title">
                  AI Analysis &amp; Recommendation
                </h2>

                <p className="section__subtitle">
                  Cross-Reel inference powered by engagement signals
                </p>
              </div>

              {isComplete && (
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={handleReset}
                >
                  Reset Analysis
                </button>
              )}
            </div>

            <div className="analysis-panel__content">

              {/* Loading state */}
              {isLoading && <LoadingAnalysis />}

              {/* Error state */}
              {error && (
                <div className="error-message">
                  <p>{error}</p>

                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={handleAnalyze}
                  >
                    Try Again
                  </button>
                </div>
              )}

              {/* AI result */}
              {isComplete &&
                aiResult &&
                analysisForUI &&
                recommendationForUI && (
                  <div className="analysis-panel__results">

                    <AnalysisSection
                      result={analysisForUI}
                      visible={true}
                    />

                    <RecommendationCard
                      recommendation={recommendationForUI}
                      visible={true}
                    />

                  </div>
                )}

            </div>
          </section>
        )}

        {/* Additional insights */}
        <InsightsSection
          insights={insights}
          visible={isComplete}
        />

        {/* Interest profile */}
        <InterestProfile
          profile={interestProfile}
          visible={isComplete}
        />

      </main>

      <Footer />
    </div>
  )
}