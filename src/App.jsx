import React from 'react';
import Counter from './components/Counter';
import Parent from './components/Parent';
import UserName from './components/UserName';
import UserInfo from './components/UserInfo';
import TextInput from './components/TextInput';
import ResettableCounter from './components/ResttableCounter';
import ItemList from './components/ItemList';
import TaskList from './components/TaskList';
import CounterApp from './components/CounterApp';
import NameDisplay from './components/NameDisplay';
import TaskListApp from './components/TaskListApp';
import LightToggle from './components/ListToggle';


function App() {
  return (
    <>
    <div>
      <h1>My Counter App</h1>
      <Counter />
    </div>
    <div>
      <h1>State vs Props Example</h1>
      <Parent />
      <UserName />
      <UserInfo />
      <TextInput />
    </div>
    <div>
      <ResettableCounter />
      <ItemList />
      <TaskList />
    </div>
    <div>
       <CounterApp />
    </div>
    <div><br />
      <NameDisplay />
      <TaskListApp />
    </div>
    <div>
      <LightToggle />
    </div>
    </>
  );
}

export default App;
