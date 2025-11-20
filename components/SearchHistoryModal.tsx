import React, { useState } from 'react';
import { XIcon } from './icons/Icons';
import { SearchResult } from '../types';

interface SearchHistoryModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const searchData: SearchResult[] = [
  { id: 146649, name: "Wajid Mehtab", fatherName: "Raza", gender: "Male", age: 28, province: "Info 3", district: "Info 2", city: "Karachi", phoneNo: "0210000000", address: "Karachi", heardFrom: "Info 5", cnic: "35201-12345...", cellNo: "03452302376" },
  { id: 146650, name: "Wajid Mehtab", fatherName: "Raza", gender: "Male", age: 28, province: "Punjab", district: "Lahore", city: "Lahore", phoneNo: "0210000000", address: "123 Street, L...", heardFrom: "Social Media", cnic: "35201-12345...", cellNo: "03452302376" },
  { id: 147656, name: "Wajid", fatherName: "RRRRR", gender: "Male", age: 4, province: "Khyber Pakht...", district: "Abbottabbad", city: "Abbottabbad", phoneNo: "03452302376", address: "2158tk", heardFrom: "Word of mou...", cnic: "1254211455...", cellNo: "12121" },
  { id: 147657, name: "Name", fatherName: "Father", gender: "Male", age: 1, province: "Khyber Pakht...", district: "Abbottabbad", city: "Abbottabbad", phoneNo: "03452302376", address: "Address", heardFrom: "Word of mou...", cnic: "Cnic", cellNo: "Callback1" },
  { id: 147658, name: "Irfan", fatherName: "nawaz", gender: "Male", age: 30, province: "Khyber Pakht...", district: "Shangla", city: "Alpuri", phoneNo: "03452302376", address: "malir", heardFrom: "Rickshaw Ca...", cnic: "452544566245", cellNo: "1" },
  { id: 147661, name: "aman", fatherName: "Aman", gender: "Male", age: 50, province: "Khyber Pakht...", district: "Abbottabbad", city: "Abbottabbad", phoneNo: "03452302376", address: "4", heardFrom: "TV / Cable", cnic: "4240144688...", cellNo: "1" },
  { id: 148651, name: "Wajid", fatherName: "raza", gender: "Male", age: 10, province: "Sindh", district: "Karachi", city: "Karachi", phoneNo: "03452302376", address: "address", heardFrom: "TV / Cable", cnic: "4240144688...", cellNo: "1" },
  { id: 148655, name: "Irfan", fatherName: "nawaz", gender: "Male", age: 33, province: "Khyber Pakht...", district: "Abbottabbad", city: "Abbottabbad", phoneNo: "03452302376", address: "4", heardFrom: "Word of mou...", cnic: "45245123456", cellNo: "1" },
  { id: 149649, name: "Wajid", fatherName: "Raza", gender: "Male", age: 22, province: "Punjab", district: "Jhang", city: "Ahmad Pur", phoneNo: "03452302376", address: "banglow no ...", heardFrom: "Radio", cnic: "4240144688...", cellNo: "11111212121" },
];

const headers = ["ID", "Name", "Father Na...", "Gender", "Age", "Province", "District", "City", "Phone No", "Address", "Heard From", "CNIC", "Cell No"];

export const SearchHistoryModal: React.FC<SearchHistoryModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-gray-100 rounded-xl shadow-2xl w-full max-w-7xl h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <header className="p-3 border-b border-gray-300 bg-white rounded-t-xl flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-6 text-sm font-semibold">
                       <span>Caller: 02100000000</span>
                       <span>Query ID: 246043</span>
                    </div>
                     <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100">
                        <XIcon className="h-6 w-6 text-gray-500" />
                    </button>
                    <span className="text-sm font-semibold">Caller ID:</span>
                </header>
                <main className="p-6 flex-1 overflow-y-auto">
                    <div className="bg-white rounded-lg shadow-md border border-gray-200">
                         <h2 className="text-xl font-semibold p-4 border-b border-gray-200">Search Results</h2>
                         <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-gray-600">
                                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                    <tr>
                                        {headers.map(h => <th key={h} scope="col" className="px-4 py-3 font-bold whitespace-nowrap">{h}</th>)}
                                    </tr>
                                </thead>
                                <tbody>
                                    {searchData.map((row) => (
                                        <tr key={row.id} className="bg-white border-b hover:bg-gray-50">
                                            <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">{row.id}</td>
                                            <td className="px-4 py-3">{row.name}</td>
                                            <td className="px-4 py-3">{row.fatherName}</td>
                                            <td className="px-4 py-3">{row.gender}</td>
                                            <td className="px-4 py-3">{row.age}</td>
                                            <td className="px-4 py-3">{row.province}</td>
                                            <td className="px-4 py-3">{row.district}</td>
                                            <td className="px-4 py-3">{row.city}</td>
                                            <td className="px-4 py-3">{row.phoneNo}</td>
                                            <td className="px-4 py-3">{row.address}</td>
                                            <td className="px-4 py-3">{row.heardFrom}</td>
                                            <td className="px-4 py-3">{row.cnic}</td>
                                            <td className="px-4 py-3">{row.cellNo}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                         </div>
                        <footer className="p-4 flex items-center justify-end text-sm text-gray-500 space-x-6">
                            <span>Rows per page: 10</span>
                            <span>1-9 of 9</span>
                            <div className="flex items-center space-x-2">
                                <button disabled className="p-1 disabled:opacity-50">{"<"}</button>
                                <button disabled className="p-1 disabled:opacity-50">{"<"}</button>
                                <button disabled className="p-1 disabled:opacity-50">{">"}</button>
                                <button disabled className="p-1 disabled:opacity-50">{">"}</button>
                            </div>
                        </footer>
                    </div>
                </main>
            </div>
        </div>
    );
};
