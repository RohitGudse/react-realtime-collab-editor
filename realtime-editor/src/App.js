import { useState } from "react";
import { v4 as uuid } from "uuid";

import Editor from "./components/Editor";
import CursorLayer from "./components/CursorLayer";
import Toolbar from "./components/Toolbar";
import StatusBar from "./components/StatusBar";
import UsersPanel from "./components/UsersPanel";
import AnimatedWrapper from "./components/AnimatedWrapper";
import JoinModal from "./components/JoinModal";
import Notification from "./components/Notification";
import ThemeToggle from "./components/ThemeToggle";
import Loader from "./components/Loader";

export default function App() {
  const [text,setText] = useState("");
  const [cursors,setCursors] = useState({});
  const [dark,setDark] = useState(false);
  const [name,setName] = useState("");
  const [loading,setLoading] = useState(false);

  const id = uuid();

  if(!name) return <JoinModal setName={setName} />;

  return (
    <AnimatedWrapper>
      <div className={dark?"dark app":"app"}>
        <Toolbar setText={setText}/>
        <ThemeToggle dark={dark} setDark={setDark}/>
        {loading && <Loader/>}

        <Editor
          text={text}
          setText={setText}
          setCursors={setCursors}
          id={id}
        />

        <CursorLayer cursors={cursors}/>
        <UsersPanel cursors={cursors}/>
        <StatusBar users={Object.keys(cursors).length}/>
        <Notification msg="Connected"/>
      </div>
    </AnimatedWrapper>
  );
}