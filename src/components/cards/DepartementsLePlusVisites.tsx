// @ts-ignore
import { Chart } from "chart.js/auto"
import { Pie } from "react-chartjs-2"
import { NetworkIcon } from "@phosphor-icons/react"
import type { DepartementsLePlusVisites } from "../../interfaces/stats";
import { useState } from "react";
import { Upload } from "lucide-react";
import ExportModal from "../modal/exportModal";
import { MoonLoader } from "react-spinners";

interface DepartementLePlusVisiteProps {
    departements: DepartementsLePlusVisites[];
    isLoading: boolean;
}

const DepartementsLePlusVisitesCard = ({departements, isLoading}: DepartementLePlusVisiteProps) => {
    const [openExport, setOpenExport] = useState<boolean>(false);
    const datasets = departements?.map(item => item.total);
    const labels = departements?.map(item => item.departement);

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
                <div className="absolute top-13 w-[97%] h-73.5 overflow-x-auto flex items-center justify-center">
                    {
                        isLoading ? (
                            <div className="w-full h-full flex items-center justify-center">
                                <MoonLoader size={24} color="#EEEEF0" />
                            </div>
                        ) : (
                            <Pie 
                                className="w-full h-full"
                                data={{
                                    labels,
                                    datasets: [{
                                        label: 'Nombre de visite',
                                        data: datasets
                                    }]
                                }}
                                options={{
                                    maintainAspectRatio: false,  
                                    plugins: {
                                        legend: {
                                            align: "center",
                                            position: "bottom"
                                        }                                        
                                    }                                                                  
                                }}
                            />
                        )
                    }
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
