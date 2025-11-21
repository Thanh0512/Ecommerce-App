import React, { useEffect, useState } from 'react';
import HistoryAPI from '../API/HistoryAPI';
import { Link } from "react-router-dom";

function Home(props) {
  const [orders, setOrders] = useState([]);
  const [summary, setSummary] = useState({
    clients: 0,
    earningsOfMonth: 0,
    newOrders: 0
  });

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await HistoryAPI.getAllOrders(); 
        setOrders(response.orders);
        setSummary(response.summary);
      } catch (err) {
        console.error("❌ Lỗi lấy orders:", err);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className='page-wrapper'>
      <div className='page-breadcrumb'>
        <div className='row'>
          <div className='col-7 align-self-center'>
            <div className='d-flex align-items-center'>
              <nav aria-label='breadcrumb'>
                <ol className='breadcrumb m-0 p-0'>
                  <li className='breadcrumb-item'>
                    <Link to='/'>Dashboard</Link>
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <div className='container-fluid'>
        
        <div className='card-group'>
          <div className='card border-right'>
            <div className='card-body'>
              <div className='d-flex d-lg-flex d-md-block align-items-center'>
                <div>
                  <div className='d-inline-flex align-items-center'>
                    <h2 className='text-dark mb-1 font-weight-medium'>
                      {summary.clients}
                    </h2>
                  </div>
                  <h6 className='text-muted font-weight-normal mb-0 w-100 text-truncate'>
                    Clients
                  </h6>
                </div>
                <div className='ml-auto mt-md-3 mt-lg-0'>
                  <span className='opacity-7 text-muted'>
                    <i data-feather='user-plus'></i>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className='card border-right'>
            <div className='card-body'>
              <div className='d-flex d-lg-flex d-md-block align-items-center'>
                <div>
                  <h2 className='text-dark mb-1 w-100 text-truncate font-weight-medium'>
                    {summary.earningsOfMonth.toLocaleString('vi-VN')}
                    <sup className='set-doller'>₫</sup>
                  </h2>
                  <h6 className='text-muted font-weight-normal mb-0 w-100 text-truncate'>
                    Earnings of Month
                  </h6>
                </div>
                <div className='ml-auto mt-md-3 mt-lg-0'>
                  <span className='opacity-7 text-muted'>
                    <i data-feather='dollar-sign'></i>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className='card border-right'>
            <div className='card-body'>
              <div className='d-flex d-lg-flex d-md-block align-items-center'>
                <div>
                  <div className='d-inline-flex align-items-center'>
                    <h2 className='text-dark mb-1 font-weight-medium'>
                      {summary.newOrders}
                    </h2>
                  </div>
                  <h6 className='text-muted font-weight-normal mb-0 w-100 text-truncate'>
                    New Order
                  </h6>
                </div>
                <div className='ml-auto mt-md-3 mt-lg-0'>
                  <span className='opacity-7 text-muted'>
                    <i data-feather='file-plus'></i>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* History table */}
        <div className='row'>
          <div className='col-12'>
            <div className='card'>
              <div className='card-body'>
                <h4 className='card-title'>History</h4>
                <br />
                <div className='table-responsive'>
                  <table className='table table-striped table-bordered no-wrap'>
                    <thead>
                      <tr>
                        <th>ID User</th>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Address</th>
                        <th>Total</th>
                        <th>Delivery</th>
                        <th>Status</th>
                        <th>Detail</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((value) => (
                        <tr key={value.idOrder}>
                          <td>{value.idUser}</td>
                          <td>{value.name}</td>
                          <td>{value.phone}</td>
                          <td>{value.address}</td>
                          <td>{value.total.toLocaleString('vi-VN')}VND</td>
                          <td>{value.delivery}</td>
                          <td>{value.status}</td>
                          <td>
                            <button className='btn btn-success'>View</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className='footer text-center text-muted'></footer>
    </div>
  );
}

export default Home;
