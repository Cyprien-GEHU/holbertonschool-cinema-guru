import Input from "./../../components/general/Input";
import Button from "./../../components/general/Button";
import { faKey, faUser, faPlus } from "@fortawesome/free-solid-svg-icons";

export default function Register({ username, password, setUsername, setPassword}) {
  return (
      <div className="register-container">
        <h1>Create a new account</h1>
        <Input
          label="Username:"
          icon={faUser}
          value={username}
          setValue={setUsername}
        />
        <Input
          label="Password:"
          icon={faKey}
          type="password"
          value={password}
          setValue={setPassword}
        />
        <Button label="Sign Up" icon={faPlus}/>
      </div>
  );
}