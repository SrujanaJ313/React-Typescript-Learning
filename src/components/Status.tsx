type StatusProps = {
  status: "loading" | "success" | "error";
};
// status: string

const Status = (props: StatusProps) => {
  let message = "";
  if (props.status === "loading") {
    message = `loading....`;
  } else if (props.status === "success") {
    message = `Data Fetched Successfully!!!!`;
  } else if (props.status === "error") {
    message = `Error while loading data!!!`;
  }
  return <h1>{message}</h1>;
};

export default Status;
