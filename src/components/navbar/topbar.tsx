import { useState } from "react";
import NotificationModal from "../modal/notificationModal";
import { BellIcon } from "lucide-react";
import { useFetchListeNotification } from "../../hooks/notifications/useFetchNotification";

interface Props {
    pathname: string;
}

const Topbar = ({pathname}: Props) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const { hasNoReadNotification } = useFetchListeNotification();  

    return (
        <div className="relative px-8 py-3 w-full  flex items-center justify-between gap-4">
            <span className="text-lg text-gris-1 font-bold">{pathname}</span>
            <div className="flex items-center justify-center gap-4">
                <div onClick={() => setIsOpen(!isOpen)} className="relative cursor-pointer size-8 aspect-square rounded-full bg-bleu-12 flex items-center justify-center transition duration-200 ease-in-out hover:bg-bleu-11/70">
                    <BellIcon strokeWidth={1.25} className="size-6 stroke-bleu-9 aspect-square" />
                    {
                        hasNoReadNotification &&
                        <div className="absolute top-0 right-0 size-2 bg-bleu-9 rounded-full block" />
                    }                    
                </div>
                <div className="flex items-center justify-center gap-2">
                    <>
                        
                        <div className="bg-bleu-9 size-8 aspect-square rounded-full flex items-center justify-center">
                            <span className="text-lg text-gris-12 font-bold">{("Admin").charAt(0).toUpperCase()}</span>
                        </div>                                
                        <div className="flex flex-col items-start justify-center">
                            <span className="text-sm text-gris-1 font-bold">Admin Admin</span>
                            <span className="text-xs text-gris-8 font-semibold">Administrateur</span>
                        </div>
                    </>                
                </div>
            </div>
            {
                isOpen && <NotificationModal isOpen={isOpen} setIsOpen={setIsOpen} />
            }
        </div>
    )
}

export default Topbar
