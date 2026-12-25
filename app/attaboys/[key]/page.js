import Link from 'next/link';
import { notFound } from 'next/navigation';

import { getAttaboys, isOwnerKey } from '@/utils/attaboys/attaboys';

import PageContainer from '@/components/animations/PageContainer';
import NavigationContainer from '@/components/layout/navigation/NavigationContainer';

// The owner's private count of hearts and shares. Nothing on the site links
// here, Google is told to skip it, and a wrong key gets "Page Not Found."

export const dynamic = 'force-dynamic';

export const metadata = {
	title: 'Attaboys',
	robots: { index: false, follow: false },
};

const when = (iso) =>
	iso
		? new Date(iso).toLocaleString('en-US', {
				timeZone: 'America/Chicago',
				month: 'short',
				day: 'numeric',
				hour: 'numeric',
				minute: '2-digit',
			})
		: '';

const Group = ({ title, rows }) => (
	<section>
		<h2 className='!text-[1.5rem] text-gold'>{title}</h2>
		<table className='mt-0.75 w-full max-w-[52rem] text-left text-paragraph'>
			<thead>
				<tr className='border-b border-white/30 text-paragraph-sm text-white/70'>
					<th className='py-0.5 pr-1 font-[600]'>Page</th>
					<th className='w-[4.5rem] py-0.5 text-right font-[600]'>Likes</th>
					<th className='w-[4.5rem] py-0.5 text-right font-[600]'>Shares</th>
					<th className='hidden w-[12rem] py-0.5 text-right font-[600] md:table-cell'>
						Last one
					</th>
				</tr>
			</thead>
			<tbody>
				{rows.map((row) => (
					<tr key={row.page} className='border-b border-white/10'>
						<td className='py-0.5 pr-1'>
							<Link href={row.page} className='hover:text-gold hover:underline'>
								{row.name}
							</Link>
						</td>
						<td className='py-0.5 text-right font-[700]'>{row.likes}</td>
						<td className='py-0.5 text-right font-[700]'>{row.shares}</td>
						<td className='hidden py-0.5 text-right text-paragraph-sm text-white/70 md:table-cell'>
							{when(row.last)}
						</td>
					</tr>
				))}
			</tbody>
		</table>
	</section>
);

const AttaboysPage = async ({ params }) => {
	const { key } = await params;
	if (!isOwnerKey(key)) notFound();

	const counts = await getAttaboys();

	return (
		<>
			<NavigationContainer />
			<PageContainer>
				<div className='max-container space-y-2.5 pt-6 lg:pt-10 3xl:pt-12'>
					<div className='space-y-0.5'>
						<p className='text-overline text-gold'>For Jeff only</p>
						<h1>Attaboys</h1>
						<p className='text-paragraph-lg'>
							{counts.likes} {counts.likes === 1 ? 'like' : 'likes'} and {counts.shares}{' '}
							{counts.shares === 1 ? 'share' : 'shares'} so far. Refresh the page for the
							latest.
						</p>
					</div>
					<Group title='Floor plans' rows={counts.plans} />
					<Group title='Job pages' rows={counts.jobs} />
					<Group title='Other pages' rows={counts.others} />
				</div>
			</PageContainer>
		</>
	);
};

export default AttaboysPage;
