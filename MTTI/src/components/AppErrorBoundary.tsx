import { Component, type ErrorInfo, type ReactNode } from 'react';

type AppErrorBoundaryProps = {
  children: ReactNode;
};

type AppErrorBoundaryState = {
  hasError: boolean;
};

export class AppErrorBoundary extends Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
  state: AppErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('App crashed:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="app-fallback">
          <div className="app-fallback__card">
            <p>页面刚刚开小差了</p>
            <h1>刷新后继续演示</h1>
            <button className="game-primary" type="button" onClick={this.handleReload}>
              重新加载页面
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
