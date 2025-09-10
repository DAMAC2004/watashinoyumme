type HelloWorldProps = {
  name: string;
};

export default function HelloWorld({ name }: HelloWorldProps) {
  return (
    <div className="p-4 bg-blue-100 border border-blue-300 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold text-blue-600">
        Hello, {name}! 👋
      </h1>
      <p className="text-gray-700 mt-2 flex items-center justify-center">
        Bienvenido a tu primer componente con React + TypeScript + Tailwind.
      </p>
    </div>
  );
}
