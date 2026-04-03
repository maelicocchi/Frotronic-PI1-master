export const dynamic = 'force-dynamic';

import { prisma } from '../../../lib/prisma';
import Link from 'next/link';
import Footer from "../components/footer";
import TripRequestActions from './TripRequestActions';

export default async function Dashboard({ searchParams }: { searchParams?: { view?: string } }) {
    const view = searchParams?.view === 'approved' ? 'approved' : searchParams?.view === 'denied' ? 'denied' : 'pending';
    const statusFilter = view === 'approved' ? 'APPROVED' : view === 'denied' ? 'DENIED' : 'PENDING';

    const tripRequests = await prisma.tripRequest.findMany({
        where: { status: statusFilter },
        orderBy: { createdAt: 'desc' }
    });

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-8">
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-4xl font-bold text-gray-800">Dashboard - Pedidos de Viagem</h1>
                    <div className="space-x-2">
                        <Link href="/dashboard" className={`px-4 py-2 rounded ${view === 'pending' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'}`}>
                            Pendentes
                        </Link>
                        <Link href="/dashboard/approved" className={`px-4 py-2 rounded ${view === 'approved' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'}`}>
                            Aprovados
                        </Link>
                        <Link href="/dashboard/denied" className={`px-4 py-2 rounded ${view === 'denied' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'}`}>
                            Negados
                        </Link>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg text-black">
                    <h2 className="text-2xl font-semibold mb-4">{view === 'approved' ? 'Pedidos Aprovados' : 'Pedidos Pendentes'}</h2>
                    {tripRequests.length === 0 ? (
                        <p className="text-gray-600">Nenhum pedido encontrado.</p>
                    ) : (
                        <div className="space-y-4">
                            {tripRequests.map((request) => (
                                <div key={request.id} className="border border-gray-300 p-4 rounded-lg text-black">
                                    <h3 className="text-xl font-semibold">{request.fullName}</h3>
                                    <p><strong>Motivo:</strong> {request.reason}</p>
                                    <p><strong>Tipo:</strong> {request.type}</p>
                                    <p><strong>Motoristas:</strong> {request.drivers}</p>
                                    <p><strong>Data:</strong> {new Date(request.date).toLocaleDateString('pt-BR')}</p>
                                    <p><strong>Hora de Ida:</strong> {request.departureTime}</p>
                                    {request.returnTime && <p><strong>Hora de Volta:</strong> {request.returnTime}</p>}
                                    <p><strong>Precisa de Carretinha:</strong> {request.needsTrailer ? 'Sim' : 'Não'}</p>
                                    <p><strong>Status:</strong> {request.status}</p>
                                    <p className="text-sm text-gray-500">Criado em: {new Date(request.createdAt).toLocaleString('pt-BR')}</p>
                                    {request.decisionAt && <p className="text-sm text-gray-500">Decisão em: {new Date(request.decisionAt).toLocaleString('pt-BR')}</p>}
                                    {view === 'pending' && <TripRequestActions id={request.id} />}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <Footer />
        </div>
    );
}