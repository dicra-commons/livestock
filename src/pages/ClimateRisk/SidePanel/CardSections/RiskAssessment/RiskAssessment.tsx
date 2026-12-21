import { riskDataDummy } from '@/utils/dummyData';
import { Fragment } from 'react/jsx-runtime';
import RiskFactors from './RiskFactors/RiskFactors';

const RiskAssessment = ({ fromAdmin = false }) => {
  const isLoading = false;
  return (
    <Fragment>
      <div className={`w-full px-4 ${fromAdmin ? '' : ''}`}>
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="w-12 h-12 border-4 border-t-4 border-gray-300 border-t-primary rounded-full animate-spin"></div>
          </div>
        ) : (
          <RiskFactors apiData={riskDataDummy} />
        )}
      </div>
    </Fragment>
  );
};

export default RiskAssessment;
