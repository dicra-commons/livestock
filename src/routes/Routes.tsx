import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { PublicRoute } from './Routing';
import { publicRoutes } from './PublicRoutes';
// import { protectedRoutes } from './ProtectedRoutes';

const NotFoundPage = lazy(() => import('@/components/NotFound/NotFound'));

/* Full-Screen State Boundary Loader                                   */
function BoundaryLoader() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '14px',
        background:
          'linear-gradient(135deg, #fdf3e7 0%, #fce8d5 35%, #fbd5d0 65%, #f9c6c6 100%)',
      }}
      className="dark:[background:linear-gradient(135deg,#0f1117_0%,#1a1f2e_40%,#1e2233_70%,#151921_100%)]"
    >
      {/* Terra-cotta rotating spinner */}
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: '3px solid rgba(196,123,85,0.2)',
          borderTopColor: '#C47B55',
          animation: 'boundary-spin 0.9s linear infinite',
        }}
      />
      {/* Pulsing status text */}
      <p
        style={{
          margin: 0,
          fontSize: '11px',
          fontWeight: 500,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: '#9ca3af',
          animation: 'boundary-pulse 1.8s ease-in-out infinite',
        }}
        className="dark:!text-[#6b7280]"
      >
        Loading state boundary data...
      </p>
      <style>{`
        @keyframes boundary-spin {
          to { transform: rotate(360deg); }
        }
        @keyframes boundary-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }
      `}</style>
    </div>
  );
}

const AppRoutes = () => {
  return (
    <Suspense fallback={<BoundaryLoader />}>
      <Routes>
        {publicRoutes.map((route, index) => {
          return (
            <Route
              path={route?.path}
              element={
                <PublicRoute>
                  <route.element />
                </PublicRoute>
              }
              key={index}
            />
          );
        })}

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
