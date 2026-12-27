/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PaceProvider, usePace } from './context/PaceContext';
import { Layout } from './components/Layout';
import { SearchStartPage } from './components/pages/SearchStartPage';
import { CrowdCheckPage } from './components/pages/CrowdCheckPage';
import { SafePathwaysPage } from './components/pages/SafePathwaysPage';
import { PathwayPassPage } from './components/pages/PathwayPassPage';
import { StaffMonitorPage } from './components/pages/StaffMonitorPage';
import { GuardDispatchPage } from './components/pages/GuardDispatchPage';
import { PublicSignPage } from './components/pages/PublicSignPage';

function PaceRouter() {
  const { page } = usePace();

  switch (page) {
    case 1:
      return <SearchStartPage />;
    case 2:
      return <CrowdCheckPage />;
    case 3:
      return <SafePathwaysPage />;
    case 4:
      return <PathwayPassPage />;
    case 5:
      return <StaffMonitorPage />;
    case 6:
      return <GuardDispatchPage />;
    case 7:
      return <PublicSignPage />;
    default:
      return <SearchStartPage />;
  }
}

export default function App() {
  return (
    <PaceProvider>
      <Layout>
        <PaceRouter />
      </Layout>
    </PaceProvider>
  );
}
