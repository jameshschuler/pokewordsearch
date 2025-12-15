import octo from "../assets/octo.gif";

export function PageLoader() {
  return (
    <div className="w-full flex justify-center items-center">
      <img src={octo} alt="Loading" />
    </div>
  );
}
