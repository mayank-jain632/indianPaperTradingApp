import { Metadata } from 'next';
import { StockDetailPageClient } from "@/components/stocks/stock-detail-page"

export async function generateMetadata({ params }: { params: { symbol: string } }): Promise<Metadata> {
    const symbol = params.symbol;
    return {
        title: `${symbol} Stock Details`,
        description: `View detailed information about ${symbol} stock`,
    };
}

export default function StockDetailPage({ params }: { params: { symbol: string } }) {
    return <StockDetailPageClient symbol={params.symbol} />;
}
