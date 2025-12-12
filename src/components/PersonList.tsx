type PersonListProps = {
  name: {
    firstName: string;
    lastName: string;
  }[];
};

const PersonList = (props: PersonListProps) => {
  return (
    <div>
      {props.name.map((name) => (
        <h1>
          {name.firstName} {name.lastName}
        </h1>
      ))}
    </div>
  );
};

export default PersonList;
