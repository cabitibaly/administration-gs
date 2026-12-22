import { ToastContainer } from "react-toastify"
import Topbar from "../navbar/topbar"
import { useState } from "react"
import DropdownEtat from "../dropdowns/dropdownEtat"
import { Check, Upload } from "lucide-react"
import VisiteLigne from "../cards/visiteLigne"
import Datepicker from "../date-picker/datepicker"
import VisiteDetails from "../modal/visiteDetails"
import { useFetchVisites } from "../../hooks/visites/useFetchVisites"
import { formatEtatForDB } from "../../utils/formatEtat"
import { useOnReachEnd } from "../../hooks/scroll/useOnReachEnd"
import { MoonLoader } from "react-spinners"
import ExportModal from "../modal/exportModal"

const VisitesBody = () => {    
    const [etat, setEtat] = useState<string>("")
    const [date, setDate] = useState<Date | undefined>()
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [openExport, setOpenExport] = useState<boolean>(false);
    const [visiteId, setVisiteId] = useState<number | null>(null);
    const [isParentChecked, setIsParentChecked] = useState<boolean>(false);
    const { visites, handleLoadMore, hasNextPage, isLoading } = useFetchVisites(date?.toISOString(), formatEtatForDB(etat));
    const sentinelRef = useOnReachEnd(handleLoadMore, hasNextPage);

    return (
        <div className="w-full flex flex-col items-start justify-start gap-0">
            <div className="absolute top-0"><ToastContainer /></div>
            <Topbar pathname="Visites" />        
            <div className="px-8 overflow-x-hidden overflow-y-auto h-[85.5vh] w-full flex flex-col items-start justify-start gap-4">
                <div className="border-t border-gris-6/20 pt-3 w-full shrink-0 flex items-start justify-between space-x-4">
                    <div className="w-auto flex items-center justify-center gap-4">
                        <DropdownEtat etat={etat} setEtat={setEtat} />
                        <Datepicker 
                            date={date}
                            setDate={setDate}
                        />                        
                        <button 
                            onClick={() =>{
                                setEtat("")
                                setDate(undefined)                                
                            }} 
                            className="cursor-pointer px-3 py-1.5 bg-bleu-9 rounded-lg tetx-sm text-gris-12 font-medium transition duration-200 hover:bg-bleu-11"
                        >
                            Réinitialiser
                        </button>                                                                      
                    </div>
                    <button 
                        onClick={() => setOpenExport(!openExport)} 
                        className="border border-bleu-9 cursor-pointer px-3 py-1.25 bg-transparent rounded-lg transition duration-200 flex items-center justify-between space-x-2 group hover:bg-bleu-11 hover:border-transparent"
                    >
                        <Upload size={16} color="#0C7DEF" strokeWidth={1.5} className="group-hover:stroke-gris-12" />
                        <span className="tetx-sm text-bleu-9 font-medium transition duration-200 group-hover:text-gris-12">Exporter</span>
                    </button>
                </div>
                <div className="border border-bleu-11 w-full flex-1 relative rounded-3xl overflow-x-auto shrink-0">                            
                    {        
                        isLoading ? (
                            <div className="w-full h-full flex items-center justify-center">
                                <MoonLoader size={24} color="#0C7DEF" />
                            </div>
                        ) : (   
                                visites?.length == 0 ? (
                                    <div className="w-full h-full flex items-center justify-center">                            
                                        <span className="text-lg text-gris-1 font-medium">Aucune visite</span>
                                    </div>
                                ) : (    
                                        <table className="absolute top-0 left-0 w-full text-sm text-left text-gris-12">
                                            <thead className="text-sm text-bleu-9 uppercase bg-tranparent">
                                                <tr>
                                                    <th scope="col" className="p-4">
                                                        <div className="flex items-center">
                                                            <div onClick={() => setIsParentChecked(!isParentChecked)} className={`rounded-md cursor-pointer border size-5 flex items-center justify-center transition duration-200 ease-in-out ${isParentChecked ? "bg-bleu-9 border-transparent" : "border-bleu-6 bg-transparent"}`}>
                                                                {isParentChecked && <Check className={`size-4 stroke-bleu-12`} />}
                                                            </div>
                                                        </div>
                                                    </th>
                                                    <th scope="col" className="px-6 py-3 w-60">
                                                        Visiteur
                                                    </th>
                                                    <th scope="col" className="px-6 py-3">
                                                        Hôte
                                                    </th>
                                                    <th scope="col" className="px-6 py-3">
                                                        Etat visite
                                                    </th>
                                                    <th scope="col" className="px-6 py-3">
                                                        Arrivée
                                                    </th>                                
                                                    <th scope="col" className="px-6 py-3">
                                                        Départ
                                                    </th>
                                                    <th scope="col" className="px-6 py-3">
                                                        Date création
                                                    </th>
                                                    <th scope="col" className="px-6 py-3">
                                                        Action
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    visites?.map(visite => (
                                                        <VisiteLigne
                                                            key={visite.id}
                                                            ref={sentinelRef} 
                                                            visite={visite} 
                                                            isOpen={isOpen} 
                                                            setIsOpen={setIsOpen} 
                                                            setVisitId={setVisiteId}
                                                        />
                                                    ))
                                                }
                                            </tbody>
                                        </table>
                                    )
                            )
                    }
                </div>                
            </div>
            {
                isOpen && visiteId && 
                    <VisiteDetails 
                        isOpen={isOpen} 
                        setIsOpen={setIsOpen} 
                        visiteId={visiteId}
                    />
            }

            {
                openExport &&
                <ExportModal 
                    isOpen={openExport}
                    setIsOpen={setOpenExport}
                    url="/visites/export"
                    entite="visite"
                />
            }
        </div>
    )
}

export default VisitesBody
