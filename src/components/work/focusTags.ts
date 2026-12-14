const focusTones = [
	"bg-[#E3EFDF] text-[#20432B] border-[#50744C] dark:bg-[#202F24] dark:text-[#D7EDD4] dark:border-[#799879]",
	"bg-[#C7E9BE] text-[#193C26] border-[#476B42] dark:bg-[#233D2A] dark:text-[#D2EDCD] dark:border-[#81A984]",
	"bg-[#A3D8A4] text-[#153821] border-[#3C643B] dark:bg-[#284B30] dark:text-[#D8F5D2] dark:border-[#8AB78D]",
	"bg-[#82C388] text-[#102F1C] border-[#345432] dark:bg-[#2B5B36] dark:text-[#E3F9DF] dark:border-[#A3CFA3]",
	"bg-[#5BA66B] text-[#092918] border-[#264629] dark:bg-[#346B40] dark:text-[#F2FFF0] dark:border-[#B4DFB1]",
];

export function focusTagClass(index: number) {
	return `border-[1.5px] px-3.5 py-1.5 font-mono text-xs font-semibold ${focusTones[index % focusTones.length]}`;
}
