import { Metadata } from 'next';
import { FutureDetailPageClient } from "@/components/futures/futures-detail-page"

export async function generateMetadata({ params }: { params: { symbol: string } }): Promise<Metadata> {
    const symbol = params.symbol;
    return {
        title: `${symbol} Future Details`,
        description: `View detailed information about ${symbol} stock`,
    };
}

export default function StockDetailPage({ params }: { params: { symbol: string } }) {
    return <FutureDetailPageClient symbol={params.symbol} />;
}
