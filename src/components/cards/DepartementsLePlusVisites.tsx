import { NetworkIcon } from "@phosphor-icons/react"
import type { DepartementsLePlusVisites } from "../../interfaces/stats";
import { useState } from "react";
import { Upload } from "lucide-react";
import ExportModal from "../modal/exportModal";

interface DepartementLePlusVisiteProps {
    departements: DepartementsLePlusVisites[];
}

const DepartementsLePlusVisitesCard = ({departements}: DepartementLePlusVisiteProps) => {
    const [openExport, setOpenExport] = useState<boolean>(false);

    return (
        <>
            <div className="relative p-2.5 bg-bleu-12/50 rounded-2xl w-1/2 h-90 flex flex-col items-start justify-start gap-3">
                <div className="w-full flex items-center justify-between">                
                    <div className="flex items-center justify-center gap-2">
                        <div className="size-6 rounded-full bg-bleu-9 flex items-center justify-center">
                            <NetworkIcon className="size-4 aspect-square" />
                        </div>
                        <span className="text-base text-bleu-9 font-medium">Departement le plus visité</span>
                    </div>
                    <button 
                        onClick={() => setOpenExport(!openExport)} 
                        className="border border-bleu-9 cursor-pointer px-2 py-1 bg-bleu-9 rounded-xl transition duration-200 flex items-center justify-between space-x-2 group hover:bg-bleu-11 hover:border-transparent"
                    > 
                        <Upload size={16} strokeWidth={2} className="stroke-gris-12 group-hover:stroke-gris-12" />                   
                        <span className="tetx-xs text-gris-12 font-medium transition duration-200 group-hover:text-gris-12">Exporter</span>
                    </button>
                </div>
                <div className="absolute top-13 border border-bleu-11 rounded-2xl w-[97%] h-73.5 overflow-x-auto">
                    <table className="rounded-2xl w-full text-base text-left">
                        <thead className="rounded-2xl text-sm text-bleu-9 uppercase">
                            <tr className="">
                                <th scope="col" className="px-6 py-3 font-bold">
                                    Rang
                                </th>
                                <th scope="col" className="px-6 py-3 font-bold">
                                    département
                                </th>
                                <th scope="col" className="px-6 py-3 font-bold">
                                    Total
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                departements?.map((departement, index) => (
                                    <tr key={departement.departement} className="border-t border-bleu-11">
                                        <th scope="row" className="px-6 py-4 text-gris-1 font-normal">
                                            {index + 1}
                                        </th>
                                        <td className="px-6 py-4 text-gris-1 font-normal">
                                            {departement.departement}
                                        </td>
                                        <td className="px-6 py-4 text-gris-1 font-normal">                                
                                            {departement.total}
                                        </td>
                                    </tr>                                                       
                                ))
                            }                                                                               
                        </tbody>
                    </table>
                </div>
            </div>
            {
                openExport &&
                <ExportModal 
                    isOpen={openExport}
                    setIsOpen={setOpenExport}
                    url="/departement/export/departement-le-plus-visite"
                    entite="departement_le_plus_visite"
                />
            }
        </>
    )
}

export default DepartementsLePlusVisitesCard
