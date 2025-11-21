import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import HistoryAPI from '../../API/HistoryAPI';
import queryString from 'query-string';

function MainHistory() {
  const [listCart, setListCart] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const params = {
        idUser: localStorage.getItem('id_user'),
      };

      const query = '?' + queryString.stringify(params);

      try {
        const response = await HistoryAPI.getHistoryAPI(query);
        console.log(response);
        
        setListCart(response.orders || []);
      } catch (err) {
        console.error("❌ Lỗi lấy lịch sử đơn hàng:", err);
      }
    };

    fetchData();
  }, []);

  return (
    <div className='container'>
      <section className='py-5 bg-light'>
        <div className='container'>
          <div className='row px-4 px-lg-5 py-lg-4 align-items-center'>
            <div className='col-lg-6'>
              <h1 className='h2 text-uppercase mb-0'>History</h1>
            </div>
            <div className='col-lg-6 text-lg-right'>
              <nav aria-label='breadcrumb'>
                <ol className='breadcrumb justify-content-lg-end mb-0 px-0'>
                  <li className='breadcrumb-item active'>History</li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </section>

      <div className='table-responsive pt-5 pb-5'>
        <table className='table'>
          <thead className='bg-light'>
            <tr className='text-center'>
              <th><strong className='text-small text-uppercase'>ID Order</strong></th>
              <th><strong className='text-small text-uppercase'>ID User</strong></th>
              <th><strong className='text-small text-uppercase'>Name</strong></th>
              <th><strong className='text-small text-uppercase'>Phone</strong></th>
              <th><strong className='text-small text-uppercase'>Address</strong></th>
              <th><strong className='text-small text-uppercase'>Total</strong></th>
              <th><strong className='text-small text-uppercase'>Delivery</strong></th>
              <th><strong className='text-small text-uppercase'>Status</strong></th>
              <th><strong className='text-small text-uppercase'>Detail</strong></th>
            </tr>
          </thead>
          <tbody>
            {listCart.map((value) => (
              <tr className='text-center' key={value.idOrder || value._id}>
                <td><p className='mb-0 small'>{value.idOrder || value._id}</p></td>
                <td><p className='mb-0 small'>{value.idUser}</p></td>
                <td><p className='mb-0 small'>{value.name || value.fullname}</p></td>
                <td><p className='mb-0 small'>{value.phone}</p></td>
                <td><p className='mb-0 small'>{value.address}</p></td>
                <td>
                  <p className='mb-0 small'>
                    {Number(value.totalPrice || value.total).toLocaleString()} VND
                  </p>
                </td>
                <td><p className='mb-0 small'>{value.delivery}</p></td>
                <td><p className='mb-0 small'>{value.status}</p></td>
                <td>
                  <Link className='btn btn-outline-dark btn-sm' to={`/history/${value.idOrder}`}>
  View <i className='fas fa-long-arrow-alt-right ml-2'></i>
</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MainHistory;
