import { Metadata } from 'next';
import { StockDetailPageClient } from "@/components/stocks/stock-detail-page"

type Props = {
    params: {
        symbol: string
    }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const symbol = params.symbol;
    return {
        title: `${symbol} Stock Details`,
        description: `View detailed information about ${symbol} stock`,
    };
}

export default function StockDetailPage({ params }: Props) {
    return <StockDetailPageClient symbol={params.symbol} />;
}
