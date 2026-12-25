import { Component } from 'react'
import styles from './ErrorBoundary.module.scss'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)

    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      errorCount: 0,
    }
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
    }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error)
    console.error('Error info:', errorInfo)

    this.setState((prevState) => ({
      error,
      errorInfo,
      errorCount: prevState.errorCount + 1,
    }))

    const errorMessage = error?.message || ''

    const isChunkLoadError =
      errorMessage.includes(
        'Failed to fetch dynamically imported module'
      ) ||
      errorMessage.includes('ChunkLoadError') ||
      errorMessage.includes('Loading chunk')

    if (isChunkLoadError) {
      const hasReloaded = sessionStorage.getItem(
        'vite-chunk-reload'
      )

      if (!hasReloaded) {
        console.warn(
          'Chunk loading failed. Reloading application...'
        )

        sessionStorage.setItem(
          'vite-chunk-reload',
          'true'
        )

        setTimeout(() => {
          window.location.reload()
        }, 1000)

        return
      }
    }

    if (import.meta.env.PROD) {
      // sendErrorToService(error, errorInfo)
    }

    if (this.state.errorCount > 5) {
      console.error(
        'Multiple errors detected, possible critical issue'
      )
    }
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    })
  }

  handleReload = () => {
    sessionStorage.removeItem('vite-chunk-reload')
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className={styles.errorBoundary}>
          <div className={styles.errorContainer}>
            <div className={styles.errorIcon}>⚠️</div>

            <h1>Something Went Wrong</h1>

            <p className={styles.errorMessage}>
              An unexpected error occurred. Please try
              reloading the application.
            </p>

            {import.meta.env.DEV && (
              <details className={styles.errorDetails}>
                <summary>
                  Error Details (Development Only)
                </summary>

                <pre className={styles.errorStack}>
                  {this.state.error?.toString()}
                  {'\n\n'}
                  {this.state.errorInfo?.componentStack}
                </pre>
              </details>
            )}

            <div className={styles.actions}>
              <button
                onClick={this.handleReload}
                className={styles.primaryBtn}
              >
                Reload Application
              </button>

              <button
                onClick={this.handleReset}
                className={styles.secondaryBtn}
              >
                Try Again
              </button>

              <button
                onClick={() =>
                  (window.location.href = '/')
                }
                className={styles.secondaryBtn}
              >
                Go To Home
              </button>
            </div>

            <div className={styles.supportInfo}>
              <p>
                Need help? <a href="#">Contact Support</a>
              </p>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary