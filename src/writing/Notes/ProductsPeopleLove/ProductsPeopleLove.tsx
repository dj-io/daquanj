import { MarkdownPage } from '@/writing/md/primitives/MarkdownPage/MarkdownPage'
import { EmailWaterline } from '@/writing/Notes/ProductsPeopleLove/EmailWaterline/EmailWaterline'
import { PillarRoof } from '@/writing/Notes/ProductsPeopleLove/PillarRoof/PillarRoof'
import { VisitorFunnel } from '@/writing/Notes/ProductsPeopleLove/VisitorFunnel/VisitorFunnel'

const FIGURES = {
	'pillar-roof': <PillarRoof />,
	'visitor-funnel': <VisitorFunnel />,
	'email-waterline': <EmailWaterline />,
}

export function ProductsPeopleLove() {
	return <MarkdownPage slug='products-people-love' figures={FIGURES} />
}
