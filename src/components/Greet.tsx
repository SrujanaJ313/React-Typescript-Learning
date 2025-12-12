type GreetProps = {
  name: string;
  messageCount: number;
  isLoggedIn: boolean;
};

const Greet = (props: GreetProps) => {
  return props.isLoggedIn ? (
    <div>
      Hey {props.name}! You have {props.messageCount} new unread messages
    </div>
  ) : (
    "Welcome Guest"
  );
};

export default Greet;
