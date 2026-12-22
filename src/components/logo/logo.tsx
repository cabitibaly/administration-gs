
interface Props {
    isOpen?: boolean;
}

const Logo = ({isOpen}: Props) => {
    return (
        <div className=" mb-6 flex items-center justify-center gap-2">
            <div className="rounded-xl size-11 bg-gris-12 flex items-center justify-center overflow-hidden">
                <img src="/logo.png" alt="logo visital" className="size-11 object-cover" />
            </div>
            <span className={`text-xl text-gris-12 font-semibold max-lg:text-xl ${!isOpen ? "hidden" : "block"}`}>Vistal</span>
        </div>
    )
}

export default Logo
