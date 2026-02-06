

import './App.css'
// import FormHook from './components/FormHook'
import { ErrorBoundary } from "react-error-boundary";
import ErrorFallback from './components/ErrorFallback';
import MyComponents from './components/MyComponents';
import MemoComputation from './components/MemoComputation';
import CallbackExample from './components/CallbackExample';
import Button from './components/Button';
import ParentComponent from './components/ParentComponent';

// import MemoParent from './components/MemoParent';

function App() {
 

  return (
    <>
    {/* <FormHook /> */}
    {/* <ErrorBoundary FallbackComponent={ErrorFallback}>
      <MyComponents />
    </ErrorBoundary> */}
    <MemoComputation />
    {/* <MemoParent/> */}
     <CallbackExample />
     <Button />
     <ParentComponent />
    </>
  );
}

export default App;
