import TemplatePlanEntry from '@/features/plan-template/components/TemplatePlanEntry';

interface PlanPageProps {
  searchParams: Promise<{
    tripId?: string;
    dayId?: string;
    ai?: string;
    publish?: string;
    checklist?: string;
  }>;
}

const PlanPage = async ({
  searchParams,
}: PlanPageProps) => {
  const params = await searchParams;
  return (
    <TemplatePlanEntry
      tripId={params.tripId}
      dayId={params.dayId}
      ai={params.ai === '1'}
      publish={params.publish === '1'}
      checklist={params.checklist === '1'}
    />
  );
};

export default PlanPage;
