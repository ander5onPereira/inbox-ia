import { Component } from 'react';

type Props = { children: React.ReactNode };
type State = { hasError: boolean };

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  async componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('errors ErrorBoundary');
    await fetch(`${import.meta.env.VITE_API_URL}/error`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': import.meta.env.VITE_API_KEY,
      },
      body: JSON.stringify({
        message: error?.message,
        stack: error?.stack,
        component: info?.componentStack,
        url: window?.location?.href,
      }),
    });
  }

  render() {
    if (this.state.hasError) {
      return <h1>Algo deu errado 😢</h1>;
    }
    return this.props.children;
  }
}
