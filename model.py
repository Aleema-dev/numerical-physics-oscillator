import numpy as np

def damped_oscillator(m, c, k, x0, v0, t_max, dt):
    """
    Numerical solution of damped harmonic oscillator
    using explicit time integration.
    """
    t = np.arange(0, t_max, dt)
    x = np.zeros(len(t))
    v = np.zeros(len(t))

    x[0] = x0
    v[0] = v0

    for i in range(1, len(t)):
        a = -(c/m) * v[i-1] - (k/m) * x[i-1]
        v[i] = v[i-1] + a * dt
        x[i] = x[i-1] + v[i] * dt

    return {
        "time": t.tolist(),
        "displacement": x.tolist(),
        "velocity": v.tolist()
    }
