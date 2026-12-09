import Screw from "./screw";

interface DecoratorProps {
	isOn?: boolean;
}

const Decorator = ({}: DecoratorProps) => {
	return (
		<div className="decorator absolute inset-0 h-full" aria-hidden="true">
			<div className="absolute inset-y-5 left-[19.5px] w-0 border-l border-gray-300 shadow-sm shadow-gray-300 dark:border-gray-900 dark:shadow-gray-800" />
			<div className="absolute inset-y-5 right-[19.5px] w-0 border-l border-gray-300 shadow-sm shadow-gray-300 dark:border-gray-900 dark:shadow-gray-800" />
			<div className="absolute inset-x-5 top-[23.5px] h-0 border-t border-gray-300 shadow-sm shadow-gray-300 dark:border-gray-900 dark:shadow-gray-800" />
			<div className="absolute inset-x-5 bottom-[19.5px] h-0 border-t border-gray-300 shadow-sm shadow-gray-300 dark:border-gray-900 dark:shadow-gray-800" />
			<Screw className="absolute top-4 left-3 z-2" />
			<Screw className="absolute top-4 right-3 z-2" />
			<Screw className="absolute bottom-3 left-3 z-2" />
			<Screw className="absolute right-3 bottom-3 z-2" />
		</div>
	);
};

export default Decorator;
