type GreetProps = {
  name: string;
  messageCount?: number;
  isLoggedIn: boolean;
};

const Greet = (props: GreetProps) => {
  return props.isLoggedIn ? (
    <div>
      Hey {props.name}! You have {props.messageCount} new unread messages
    </div>
  ) : (
    <h1>Welcome Guest {props.name}</h1>
  );
};

export default Greet;
